-- ========================================
-- Oranium Tech Database Migration
-- Feature: Syllabus Email with PDF Attachment
-- ========================================

-- Add request_type column to existing registrations table
-- This helps differentiate between regular registrations and syllabus requests

USE a1637ue8_register;

-- Check if column exists, if not add it
SET @dbname = 'a1637ue8_register';
SET @tablename = 'registrations';
SET @columnname = 'request_type';
SET @preparedStatement = (
    SELECT IF(
        (
            SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
            WHERE
                TABLE_SCHEMA = @dbname
                AND TABLE_NAME = @tablename
                AND COLUMN_NAME = @columnname
        ) > 0,
        'SELECT 1',
        CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' VARCHAR(50) DEFAULT "registration"')
    )
);

PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Verify the column was added
DESCRIBE registrations;

-- Show recent records
SELECT * FROM registrations ORDER BY created_at DESC LIMIT 5;

-- Success message
SELECT 'Migration Complete! request_type column is ready.' AS Status;
