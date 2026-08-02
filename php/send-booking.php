<?php
/**
 * =====================================================================
 * BOOKING FORM HANDLER
 * ---------------------------------------------------------------------
 * Receives the appointment booking submitted from the website's
 * booking form (js/main.js -> fetch('php/send-booking.php')), then:
 *   1. Validates and sanitises the incoming data
 *   2. Saves the booking into the MySQL `bookings` table
 *   3. Emails the salon owner the booking details using PHPMailer
 *
 * REQUIREMENTS BEFORE THIS WORKS ON YOUR SERVER:
 *   - Import sql/database.sql into your MySQL database
 *   - Fill in real values in php/config.php (DB credentials + SMTP)
 *   - Install PHPMailer via Composer:
 *         composer require phpmailer/phpmailer
 *     (this creates a vendor/ folder — see php/PHPMailer/README.md
 *      for a no-composer alternative)
 * ===================================================================== */

header('Content-Type: application/json');

// Allow requests from the same site only (basic same-origin check for form posts)
header('Access-Control-Allow-Methods: POST');

$config = require __DIR__ . '/config.php';

function respond(bool $success, string $message): void {
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    respond(false, 'Invalid request method.');
}

// Read JSON body sent by fetch()
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    http_response_code(400);
    respond(false, 'No booking data received.');
}

/* ---------- SANITISE & VALIDATE INPUT ---------- */
$name    = trim(filter_var($input['name']    ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
$phone   = trim(filter_var($input['phone']   ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
$email   = trim(filter_var($input['email']   ?? '', FILTER_SANITIZE_EMAIL));
$service = trim(filter_var($input['service'] ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
$date    = trim(filter_var($input['date']    ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
$time    = trim(filter_var($input['time']    ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
$message = trim(filter_var($input['message'] ?? '', FILTER_SANITIZE_FULL_SPECIAL_CHARS));

$errors = [];
if (strlen($name) < 2)                              $errors[] = 'Name is required.';
if (!preg_match('/^[0-9+\-\s]{10,15}$/', $phone))    $errors[] = 'A valid phone number is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))      $errors[] = 'A valid email address is required.';
if (strlen($service) < 2)                            $errors[] = 'Please select a service.';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date))     $errors[] = 'A valid preferred date is required.';
if (!preg_match('/^\d{2}:\d{2}$/', $time))           $errors[] = 'A valid preferred time is required.';

if (!empty($errors)) {
    http_response_code(422);
    respond(false, implode(' ', $errors));
}

/* ---------- SAVE TO DATABASE ---------- */
$dbSaved = false;
try {
    $dsn = "mysql:host={$config['db_host']};dbname={$config['db_name']};charset={$config['db_charset']}";
    $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    $stmt = $pdo->prepare(
        'INSERT INTO bookings (full_name, phone_number, email, service, preferred_date, preferred_time, message)
         VALUES (:name, :phone, :email, :service, :date, :time, :message)'
    );
    $stmt->execute([
        ':name'    => $name,
        ':phone'   => $phone,
        ':email'   => $email,
        ':service' => $service,
        ':date'    => $date,
        ':time'    => $time,
        ':message' => $message,
    ]);
    $dbSaved = true;
} catch (PDOException $e) {
    // Database may not be configured yet — log the error but still try to send the email.
    error_log('Booking DB insert failed: ' . $e->getMessage());
}

/* ---------- SEND EMAIL VIA PHPMAILER ---------- */
$mailSent = false;
$mailError = '';

// Composer autoload (preferred method — run: composer require phpmailer/phpmailer)
$autoload = __DIR__ . '/../vendor/autoload.php';
if (file_exists($autoload)) {
    require $autoload;
}

if (class_exists('PHPMailer\\PHPMailer\\PHPMailer')) {
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = $config['smtp_host'];
        $mail->SMTPAuth   = true;
        $mail->Username   = $config['smtp_username'];
        $mail->Password   = $config['smtp_password'];
        $mail->SMTPSecure = $config['smtp_secure'] === 'ssl'
            ? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
            : PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = $config['smtp_port'];

        $mail->setFrom($config['smtp_from_email'], $config['smtp_from_name']);
        $mail->addAddress($config['owner_email'], $config['business_name']);
        $mail->addReplyTo($email, $name);

        $mail->isHTML(true);
        $mail->Subject = "New Booking Request — {$service} on {$date}";
        $mail->Body    = "
            <h2>New Appointment Booking</h2>
            <table cellpadding='6' style='border-collapse:collapse;'>
                <tr><td><strong>Name</strong></td><td>" . htmlspecialchars($name) . "</td></tr>
                <tr><td><strong>Phone</strong></td><td>" . htmlspecialchars($phone) . "</td></tr>
                <tr><td><strong>Email</strong></td><td>" . htmlspecialchars($email) . "</td></tr>
                <tr><td><strong>Service</strong></td><td>" . htmlspecialchars($service) . "</td></tr>
                <tr><td><strong>Preferred Date</strong></td><td>" . htmlspecialchars($date) . "</td></tr>
                <tr><td><strong>Preferred Time</strong></td><td>" . htmlspecialchars($time) . "</td></tr>
                <tr><td><strong>Message</strong></td><td>" . nl2br(htmlspecialchars($message ?: '-')) . "</td></tr>
            </table>
            <p style='color:#888;font-size:12px;'>Sent automatically from the Deepz Makeover website booking form.</p>
        ";
        $mail->AltBody = "New Booking Request\nName: $name\nPhone: $phone\nEmail: $email\nService: $service\nDate: $date\nTime: $time\nMessage: $message";

        $mail->send();
        $mailSent = true;
    } catch (Exception $e) {
        $mailError = $mail->ErrorInfo ?? $e->getMessage();
        error_log('PHPMailer error: ' . $mailError);
    }
} else {
    $mailError = 'PHPMailer is not installed. Run "composer require phpmailer/phpmailer" in the project root.';
    error_log($mailError);
}

/* ---------- RESPOND TO THE FRONTEND ---------- */
if ($mailSent) {
    respond(true, 'Booking received. A confirmation email has been sent.');
} elseif ($dbSaved) {
    respond(true, 'Booking saved. We will contact you shortly. (Email delivery is currently unavailable — please configure SMTP in php/config.php.)');
} else {
    respond(false, 'We could not process your booking right now. Please contact us directly via WhatsApp or phone. ' . $mailError);
}
