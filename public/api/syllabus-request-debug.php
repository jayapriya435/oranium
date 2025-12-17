<?php
// Debug version with extensive logging
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Log file
$logFile = __DIR__ . '/syllabus-debug.log';
file_put_contents($logFile, "\n\n=== NEW REQUEST " . date('Y-m-d H:i:s') . " ===\n", FILE_APPEND);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    file_put_contents($logFile, "OPTIONS request - exiting\n", FILE_APPEND);
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    file_put_contents($logFile, "Not POST method: " . $_SERVER['REQUEST_METHOD'] . "\n", FILE_APPEND);
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

file_put_contents($logFile, "Method: POST\n", FILE_APPEND);

$rawInput = file_get_contents('php://input');
file_put_contents($logFile, "Raw input: " . $rawInput . "\n", FILE_APPEND);

$input = json_decode($rawInput, true);
if (!$input) {
    file_put_contents($logFile, "JSON decode failed\n", FILE_APPEND);
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit;
}

file_put_contents($logFile, "Parsed input: " . print_r($input, true) . "\n", FILE_APPEND);

ini_set('display_errors', 1);
error_reporting(E_ALL);

// Load PHPMailer
file_put_contents($logFile, "Loading PHPMailer...\n", FILE_APPEND);
require_once __DIR__ . '/../vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

file_put_contents($logFile, "PHPMailer loaded\n", FILE_APPEND);

try {
    // Store in database
    file_put_contents($logFile, "Connecting to database...\n", FILE_APPEND);
    $pdo = new PDO("mysql:host=localhost;dbname=a1637ue8_register;charset=utf8", 
                   'a1637ue8_admin', 'Oranium@123');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    file_put_contents($logFile, "Database connected\n", FILE_APPEND);

    $stmt = $pdo->prepare("INSERT INTO registrations (full_name, mobile, email, location, category, course, request_type, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())");
    $stmt->execute([
        $input['fullName'],
        $input['mobile'],
        $input['email'],
        'Chrompet',
        'Syllabus Request',
        $input['course'],
        'syllabus'
    ]);
    file_put_contents($logFile, "Database insert successful\n", FILE_APPEND);

    // Always use Chrompet email for syllabus requests
    $adminEmail = "chrompet.oranium@gmail.com";
    $adminPass = "lzlh fuxr zjmr ifse";
    
    file_put_contents($logFile, "Admin email: $adminEmail\n", FILE_APPEND);

    // Check for PDF
    $syllabusPdfFile = 'default-syllabus.pdf';
    $syllabusPdfPath = __DIR__ . '/../../public/syllabi/' . $syllabusPdfFile;
    $pdfExists = file_exists($syllabusPdfPath);
    
    file_put_contents($logFile, "PDF path: $syllabusPdfPath\n", FILE_APPEND);
    file_put_contents($logFile, "PDF exists: " . ($pdfExists ? 'Yes' : 'No') . "\n", FILE_APPEND);

    // Send email with PHPMailer
    file_put_contents($logFile, "Creating PHPMailer instance...\n", FILE_APPEND);
    $mail = new PHPMailer(true);

    // SMTP Configuration
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = $adminEmail;
    $mail->Password = $adminPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;
    $mail->SMTPDebug = 0;
    
    file_put_contents($logFile, "SMTP configured\n", FILE_APPEND);

    // Email content
    $mail->setFrom($adminEmail, 'Oranium Tech');
    $mail->addAddress($input['email'], $input['fullName']);
    
    $mail->isHTML(true);
    $mail->Subject = 'Your Course Syllabus - ' . $input['course'];
    
    $emailBody = "<h1>Test Email</h1><p>Thank you for your interest in {$input['course']}!</p>";
    $mail->Body = $emailBody;
    
    file_put_contents($logFile, "Email configured, sending...\n", FILE_APPEND);

    // Try to send email
    $emailSent = false;
    $emailError = '';
    
    try {
        $mail->send();
        $emailSent = true;
        file_put_contents($logFile, "Email sent successfully!\n", FILE_APPEND);
    } catch (Exception $mailException) {
        $emailError = $mailException->getMessage();
        file_put_contents($logFile, "Email send failed: $emailError\n", FILE_APPEND);
    }

    // Return response
    if ($emailSent) {
        $response = [
            'success' => true, 
            'message' => 'Syllabus has been sent to your mail',
            'debug' => 'Email sent successfully'
        ];
        file_put_contents($logFile, "Returning success response\n", FILE_APPEND);
        echo json_encode($response);
    } else {
        http_response_code(500);
        $response = [
            'success' => false, 
            'message' => 'Submission failed. Please try again or contact us directly.',
            'error' => $emailError,
            'debug' => 'Email failed to send'
        ];
        file_put_contents($logFile, "Returning error response\n", FILE_APPEND);
        echo json_encode($response);
    }

} catch (Exception $e) {
    $errorMsg = $e->getMessage();
    file_put_contents($logFile, "Exception caught: $errorMsg\n", FILE_APPEND);
    file_put_contents($logFile, "Stack trace: " . $e->getTraceAsString() . "\n", FILE_APPEND);
    
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'message' => 'Submission failed. Please try again or contact us directly.',
        'error' => $errorMsg,
        'debug' => 'Exception thrown'
    ]);
}

file_put_contents($logFile, "=== REQUEST END ===\n", FILE_APPEND);
?>
