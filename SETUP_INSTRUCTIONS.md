# Form Submission Setup Guide

## 1. cPanel Database Setup

### Create MySQL Database:
1. Login to your cPanel
2. Go to "MySQL Databases"
3. Create a new database (e.g., `your_domain_registrations`)
4. Create a MySQL user with password
5. Add the user to the database with ALL PRIVILEGES

### Import Database Table:
1. Go to phpMyAdmin in cPanel
2. Select your database
3. Import the `backend/database.sql` file
4. Or run the SQL commands manually

## 2. Upload PHP Files to cPanel

### File Structure on Server:
```
public_html/
├── backend/
│   ├── config.php
│   └── submit_form.php
└── (your React build files)
```

### Upload Steps:
1. Upload `backend/` folder to your `public_html/` directory
2. Update `backend/config.php` with your actual cPanel credentials:
   - Database host (usually `localhost`)
   - Database username
   - Database password
   - Database name
   - Email settings

## 3. Configure Email Settings

### Option A: Use cPanel Mail (Recommended)
Update `config.php`:
```php
$smtp_host = "mail.yourdomain.com";
$smtp_username = "noreply@yourdomain.com";
$smtp_password = "your_email_password";
$admin_email = "admin@yourdomain.com";
```

### Option B: Use PHPMailer for SMTP (Advanced)
If basic mail() function doesn't work, install PHPMailer:
1. Download PHPMailer
2. Upload to your server
3. Update submit_form.php to use PHPMailer

## 4. Update React App

### Update API URL:
In `StartingPage.js`, change:
```javascript
const response = await fetch('https://yourdomain.com/backend/submit_form.php', {
```
Replace `yourdomain.com` with your actual domain.

### Update CORS in config.php:
```php
header("Access-Control-Allow-Origin: https://yourdomain.com");
```
Replace with your actual domain (remove localhost for production).

## 5. Test the Setup

### Test Database Connection:
Create a test file `test_db.php`:
```php
<?php
require_once 'config.php';
try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    echo "Database connection successful!";
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>
```

### Test Form Submission:
1. Fill out the form on your website
2. Check if data appears in MySQL database
3. Check if email is received
4. Check browser console for any errors

## 6. Security Considerations

### Recommended Security Measures:
1. Add input validation and sanitization
2. Implement rate limiting
3. Add CAPTCHA for spam protection
4. Use HTTPS for all communications
5. Regularly update PHP and dependencies

### Input Validation Example:
```php
// Add to submit_form.php
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email format']);
    exit;
}

if (!preg_match('/^[0-9]{10}$/', $mobile)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid mobile number']);
    exit;
}
```

## 7. Troubleshooting

### Common Issues:
1. **CORS Error**: Update CORS headers in config.php
2. **Database Connection Failed**: Check credentials in config.php
3. **Email Not Sending**: Check email configuration or use PHPMailer
4. **Form Not Submitting**: Check browser console for JavaScript errors

### Debug Mode:
Add to config.php for debugging:
```php
error_reporting(E_ALL);
ini_set('display_errors', 1);
```
Remove in production!

## 8. Production Checklist

- [ ] Database credentials updated
- [ ] Email settings configured
- [ ] CORS headers set to production domain
- [ ] HTTPS enabled
- [ ] Error reporting disabled
- [ ] Input validation implemented
- [ ] Rate limiting added (optional)
- [ ] CAPTCHA implemented (optional)