# Installing PHPMailer

`send-booking.php` uses **PHPMailer** to send booking emails over SMTP.
For security and easy updates, install it via Composer rather than
copying library files manually.

## Option A — Composer (recommended)

From the **project root folder** (the folder containing `index.html`),
run:

```bash
composer require phpmailer/phpmailer
```

This creates a `vendor/` folder in the project root. `send-booking.php`
already looks for `vendor/autoload.php` automatically — no extra code
changes needed.

## Option B — No Composer available

If your hosting doesn't support Composer, download PHPMailer manually:

1. Download the latest release from:
   https://github.com/PHPMailer/PHPMailer/releases
2. Extract the `src/` folder contents (`PHPMailer.php`, `SMTP.php`,
   `Exception.php`) into this folder: `php/PHPMailer/src/`
3. At the top of `php/send-booking.php`, replace the autoload block with:

```php
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';
```

## SMTP credentials

Open `php/config.php` and fill in:

- `smtp_host`, `smtp_port`, `smtp_secure`
- `smtp_username` / `smtp_password` (for Gmail, generate an **App
  Password** — your normal Gmail password will not work)

Then import `sql/database.sql` into your MySQL server so bookings are
also saved to the database, and update the `db_*` values in
`php/config.php` to match your hosting credentials.
