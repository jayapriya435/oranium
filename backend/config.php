<?php
// Database configuration
$servername = "localhost";
$username = "a1637ue8_admin";
$password = "Admin@oraniumtech";
$dbname = "a1637ue8_form1";

// Email configuration
$smtp_host = "mail.yourdomain.com"; // Your cPanel mail server
$smtp_username = "noreply@yourdomain.com"; // Your domain email
$smtp_password = "your_email_password"; // Email password
$admin_email = "admin@yourdomain.com"; // Where to receive form submissions

// CORS headers
header("Access-Control-Allow-Origin: https://oraniumtech.com/backend/submit_form.php"); // Your React app URL
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}
?>