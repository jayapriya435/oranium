-- Create database table for registrations
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    mobile VARCHAR(15) NOT NULL,
    email VARCHAR(100) NOT NULL,
    location VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    course VARCHAR(200) NOT NULL,
    request_type VARCHAR(50) DEFAULT 'registration',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add request_type column if it doesn't exist (for existing databases)
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS request_type VARCHAR(50) DEFAULT 'registration';