-- =====================================================================
--  DEEPZ MAKEOVER — DATABASE SCHEMA
--  Import this file into MySQL (e.g. via phpMyAdmin > Import) before
--  using the booking form. It creates the database and the table used
--  to store appointment bookings submitted through the website.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS deepz_makeover
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE deepz_makeover;

CREATE TABLE IF NOT EXISTS bookings (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name       VARCHAR(120)      NOT NULL,
    phone_number    VARCHAR(20)       NOT NULL,
    email           VARCHAR(150)      NOT NULL,
    service         VARCHAR(100)      NOT NULL,
    preferred_date  DATE              NOT NULL,
    preferred_time  VARCHAR(20)       NOT NULL,
    message         TEXT              NULL,
    status          ENUM('new','contacted','confirmed','completed','cancelled')
                        NOT NULL DEFAULT 'new',
    created_at      TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Helpful index for quickly finding recent / upcoming bookings
CREATE INDEX idx_bookings_date ON bookings (preferred_date);
CREATE INDEX idx_bookings_status ON bookings (status);
