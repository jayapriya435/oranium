<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit;
}
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Load PHPMailer
require_once __DIR__ . '/../vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {

    // ✅ Store in DB
    $pdo = new PDO("mysql:host=localhost;dbname=a1637ue8_register;charset=utf8", 
                   'a1637ue8_admin', 'Oranium@123');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->prepare("INSERT INTO registrations (full_name, mobile, email, location, category, course, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())");
    $stmt->execute([
        $input['fullName'],
        $input['mobile'],
        $input['email'],
        $input['location'],
        $input['category'],
        $input['course']
    ]);

    // ✅ Admin Email Based on Location (case-insensitive)
    $location = strtolower(trim($input['location']));
    if ($location === 'chrompet') {
        $adminEmail = "chrompet.oranium@gmail.com";
        $adminPass = "whvr flwl frjh iozc";
    } elseif ($location === 'velachery') {
        $adminEmail = "velachery.oranium@gmail.com";
        $adminPass = "cmxw xzka fwqv krbd";
    } else {
        // Default to velachery if location doesn't match
        $adminEmail = "velachery.oranium@gmail.com";
        $adminPass = "cmxw xzka fwqv krbd";
    }

    $formMessage = "
    New Registration Details:

    Name: {$input['fullName']}
    Mobile: {$input['mobile']}
    Email: {$input['email']}
    Location: {$input['location']}
    Category: {$input['category']}
    Course: {$input['course']}
    ";

    // ✅ Send Acknowledgement Email to Customer using PHPMailer
    $customerMailSent = false;
    try {
        $mail = new PHPMailer(true);
        
        // SMTP Configuration
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = $adminEmail;
        $mail->Password = $adminPass;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port = 465;
        $mail->SMTPDebug = 2; // Enable debug output
        $mail->Debugoutput = function($str, $level) { error_log("PHPMailer: $str"); };
        $mail->Timeout = 30;
        
        // Email settings
        $mail->setFrom($adminEmail, 'Oranium Tech');
        $mail->addAddress($input['email'], $input['fullName']);
        $mail->isHTML(false);
        $mail->Subject = "Thank you for registering with Oranium Tech!";
        
        $ackBody = "Hi {$input['fullName']},

Thank you for registering with Oranium Tech!

Course: {$input['course']}
Location: {$input['location']}

Our team will contact you soon to discuss the next steps.

Best Regards,
Oranium Tech Team
Chennai - Chrompet & Velachery";

        $mail->Body = $ackBody;
        
        $customerMailSent = $mail->send();
        error_log("Customer acknowledgment email to {$input['email']}: " . ($customerMailSent ? 'SUCCESS' : 'FAILED'));
        
    } catch (Exception $e) {
        error_log("PHPMailer Error (Customer): " . $e->getMessage());
        $customerMailSent = false;
    }

    // ✅ Send Notification Email to Admin using PHPMailer
    $adminMailSent = false;
    try {
        $adminMail = new PHPMailer(true);
        
        $adminMail->isSMTP();
        $adminMail->Host = 'smtp.gmail.com';
        $adminMail->SMTPAuth = true;
        $adminMail->Username = $adminEmail;
        $adminMail->Password = $adminPass;
        $adminMail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $adminMail->Port = 465;
        $adminMail->SMTPDebug = 2;
        $adminMail->Debugoutput = function($str, $level) { error_log("PHPMailer Admin: $str"); };
        $adminMail->Timeout = 30;
        
        $adminMail->setFrom($adminEmail, 'Oranium Tech');
        $adminMail->addAddress($adminEmail);
        $adminMail->isHTML(false);
        $adminMail->Subject = "New Registration Received - {$input['course']}";
        $adminMail->Body = $formMessage;
        
        $adminMailSent = $adminMail->send();
        error_log("Admin notification email to $adminEmail: " . ($adminMailSent ? 'SUCCESS' : 'FAILED'));
        
    } catch (Exception $e) {
        error_log("PHPMailer Error (Admin): " . $e->getMessage());
        $adminMailSent = false;
    }
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Registration successful! Check your email for confirmation.',
        'email_sent' => $customerMailSent
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

?>
