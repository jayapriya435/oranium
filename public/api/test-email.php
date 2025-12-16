<?php
// Simple test to verify email sending works
header('Content-Type: application/json');
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once '../vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {
    $mail = new PHPMailer(true);
    
    // Use Chrompet credentials
    $adminEmail = "chrompet.oranium@gmail.com";
    $adminPass = "whvr flwl frjh iozc";
    
    // SMTP Configuration
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = $adminEmail;
    $mail->Password = $adminPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;
    $mail->SMTPDebug = 2; // Enable verbose debug output
    
    // Email content
    $mail->setFrom($adminEmail, 'Oranium Tech');
    $mail->addAddress($adminEmail); // Send test email to self
    
    $mail->isHTML(true);
    $mail->Subject = 'Test Email - Syllabus System';
    $mail->Body = '<h1>Test Email</h1><p>If you receive this, the email system is working correctly!</p>';
    
    $mail->send();
    
    echo json_encode([
        'success' => true,
        'message' => 'Test email sent successfully to ' . $adminEmail
    ]);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
