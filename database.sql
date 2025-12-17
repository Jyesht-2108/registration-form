-- Create database
CREATE DATABASE IF NOT EXISTS registration_db;

-- Use the database
USE registration_db;

-- Create registrations table
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    date_of_birth DATE NOT NULL,
    address TEXT NOT NULL,
    occupation VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Create a view to see recent registrations
CREATE OR REPLACE VIEW recent_registrations AS
SELECT 
    id,
    full_name,
    email,
    phone,
    date_of_birth,
    address,
    occupation,
    created_at
FROM registrations
ORDER BY created_at DESC
LIMIT 100;
