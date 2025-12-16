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

// Course to PDF mapping
$courseSyllabusMap = [
    'Artificial Intelligence & Gen-AI' => 'artificial-intelligence-gen-ai-syllabus.pdf',
    'Azure Training' => 'azure-training-syllabus.pdf',
    'AWS Training' => 'aws-training-syllabus.pdf'
];

try {
    // Store in database
    $pdo = new PDO("mysql:host=localhost;dbname=a1637ue8_register;charset=utf8", 
                   'a1637ue8_admin', 'Oranium@123');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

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

    // Always use Chrompet email
    $adminEmail = "chrompet.oranium@gmail.com";
    $adminPass = "lzlh fuxr zjmr ifse";

    // Get PDF path
    $syllabusPdfFile = $courseSyllabusMap[$input['course']] ?? 'default-syllabus.pdf';
    $syllabusPdfPath = __DIR__ . '/../syllabi/' . $syllabusPdfFile;
    $pdfExists = file_exists($syllabusPdfPath);

    // Send email function (same as register.php with attachment support)
    function sendMailWithPDF($to, $subject, $body, $from, $password, $pdfPath = null) {
        $boundary = md5(time());
        
        $message = "From: Oranium Tech <$from>\r\n";
        $message .= "To: <$to>\r\n";
        $message .= "Subject: $subject\r\n";
        $message .= "MIME-Version: 1.0\r\n";
        $message .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n\r\n";
        
        // Text part
        $message .= "--$boundary\r\n";
        $message .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
        $message .= $body . "\r\n";
        
        // PDF attachment
        if ($pdfPath && file_exists($pdfPath)) {
            $pdfContent = chunk_split(base64_encode(file_get_contents($pdfPath)));
            $pdfName = basename($pdfPath);
            
            $message .= "--$boundary\r\n";
            $message .= "Content-Type: application/pdf; name=\"$pdfName\"\r\n";
            $message .= "Content-Transfer-Encoding: base64\r\n";
            $message .= "Content-Disposition: attachment; filename=\"$pdfName\"\r\n\r\n";
            $message .= $pdfContent . "\r\n";
        }
        
        $message .= "--$boundary--";
        
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, "smtps://smtp.gmail.com:465");
        curl_setopt($ch, CURLOPT_USE_SSL, CURLUSESSL_ALL);
        curl_setopt($ch, CURLOPT_USERNAME, $from);
        curl_setopt($ch, CURLOPT_PASSWORD, $password);
        curl_setopt($ch, CURLOPT_MAIL_FROM, $from);
        curl_setopt($ch, CURLOPT_MAIL_RCPT, array($to));
        curl_setopt($ch, CURLOPT_READDATA, fopen('data://text/plain,' . $message, 'r'));
        curl_setopt($ch, CURLOPT_UPLOAD, true);
        curl_setopt($ch, CURLOPT_VERBOSE, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        
        $result = curl_exec($ch);
        $error = curl_error($ch);
        curl_close($ch);
        
        return $result !== false && empty($error);
    }

    // Customer acknowledgement with PDF
    $customerBody = "Hi {$input['fullName']},

Thank you for your interest in {$input['course']} at Oranium Tech!

" . ($pdfExists ? "Please find the detailed course syllabus attached to this email." : "We're preparing your syllabus and will send it shortly.") . "

Our team will contact you soon.

Best Regards,
Oranium Tech Team";

    $customerMailSent = sendMailWithPDF(
        $input['email'], 
        "Your Course Syllabus - {$input['course']}", 
        $customerBody, 
        $adminEmail, 
        $adminPass,
        $pdfExists ? $syllabusPdfPath : null
    );

    // Admin notification
    $adminBody = "New Syllabus Request:

Name: {$input['fullName']}
Email: {$input['email']}
Mobile: {$input['mobile']}
Course: {$input['course']}";

    sendMailWithPDF($adminEmail, "New Syllabus Request", $adminBody, $adminEmail, $adminPass);

    error_log("Syllabus email to {$input['email']}: " . ($customerMailSent ? 'SUCCESS' : 'FAILED'));

    echo json_encode(['success' => true, 'message' => 'Syllabus has been sent to your mail']);

} catch (Exception $e) {
    error_log("Syllabus error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>
