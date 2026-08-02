<?php
/**
 * =====================================================================
 * BACKEND CONFIGURATION FILE
 * ---------------------------------------------------------------------
 * This is the ONLY PHP file you need to edit to update business
 * contact details, SMTP mail settings, or database credentials.
 *
 * NOTE: If you change the email address or WhatsApp number here,
 * please also update js/config.js so the website display and the
 * booking form stay consistent.
 * ===================================================================== */

return [

    /* ---------- BUSINESS DETAILS ---------- */
    'business_name'   => 'Pradeepa S',
    'business_tagline'=> 'Bridal Makeup Artist & Beautician',

    /* ---------- CONTACT DETAILS ---------- */
    'owner_email'     => 'ppradeepa557@gmail.com',   // booking notifications are sent here
    'owner_mobile'    => '9025917781',
    'whatsapp_number' => '919025917781',             // country code + number, digits only

    /* ---------- SMTP SETTINGS (for PHPMailer) ---------- */
    /* Replace these with your real SMTP provider details before going live.
       Gmail example: use an "App Password" (not your normal Gmail password)
       generated from your Google Account > Security > App Passwords.       */
    'smtp_host'       => 'smtp.gmail.com',
    'smtp_port'       => 587,
    'smtp_username'   => 'ppradeepa557@gmail.com',
    'smtp_password'   => 'YOUR_APP_PASSWORD_HERE',   // <-- set this before deploying
    'smtp_secure'     => 'tls',                      // 'tls' or 'ssl'
    'smtp_from_email' => 'ppradeepa557@gmail.com',
    'smtp_from_name'  => 'Deepz Makeover Website',

    /* ---------- DATABASE SETTINGS (MySQL) ---------- */
    'db_host'         => 'localhost',
    'db_name'         => 'deepz_makeover',
    'db_user'         => 'root',
    'db_pass'         => '',
    'db_charset'      => 'utf8mb4',

];
