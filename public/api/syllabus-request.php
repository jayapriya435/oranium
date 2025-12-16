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

// Load PHPMailer for attachment support
require_once __DIR__ . '/../vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Course to PDF mapping - Complete list
$courseSyllabusMap = [
    'Artificial Intelligence & Gen-AI' => 'artificial-intelligence-gen-ai-syllabus.pdf',
    'Prompt Engineering' => 'prompt-engineering-syllabus.pdf',
    'Cloud Computing' => 'cloud-computing-syllabus.pdf',
    'DevOps & SRE' => 'devops-sre-syllabus.pdf',
    'Software Testing' => 'software-testing-syllabus.pdf',
    'Data Analytics' => 'Data-Analytics-syllabus.pdf',
    'Data Engineering' => 'Data-Engineering-syllabus.pdf',
    'Full-Stack Development' => 'full-stack-development-syllabus.pdf',
    'Power Platform / Low-Code Automation' => 'power-platform-syllabus.pdf',
    'Data Science' => 'Data-Science-syllabus.pdf',
    'UI/UX Design' => 'UI-UX-Design-Syllabus.pdf',
    'Data Science with Gen-AI Training' => 'data-science-gen-ai-training-syllabus.pdf',
    'Generative AI Training' => 'generative-ai-training-syllabus.pdf',
    'Prompt Engineering Training' => 'prompt-engineering-training-syllabus.pdf',
    'Agentic AI Training' => 'agentic-ai-training-syllabus.pdf',
    'Machine Learning Training' => 'machine-learning-training-syllabus.pdf',
    'Microsoft Copilot Training' => 'microsoft-copilot-training-syllabus.pdf',
    'AI in Project Management Training' => 'ai-project-management-training-syllabus.pdf',
    'AI in Excel Training' => 'ai-excel-training-syllabus.pdf',
    'AI Business Analyst Training' => 'AI-Business-Analyst-Training-syllabus.pdf',
    'AI Chatbot Development Training' => 'ai-chatbot-training-syllabus.pdf',
    'Selenium Automation Training (Java/Python/C#)' => 'Selenium-Automation-Training-syllabus.pdf',
    'Cypress Automation Training (JavaScript)' => 'cypress-automation-training-syllabus.pdf',
    'Playwright Automation Training (TypeScript)' => 'playwright-automation-training-syllabus.pdf',
    'API Testing Training (Postman + RestAssured)' => 'API-Testing-Training-(Postman + RestAssured)-syllabus.pdf',
    'Performance Testing Training (JMeter)' => 'performance-testing-training-syllabus.pdf',
    'Mobile Automation Training (Appium)' => 'mobile-automation-training-syllabus.pdf',
    'ISTQB Certification Training' => 'istqb-certification-training-syllabus.pdf',
    'SQL for Testers' => 'SQL-for-Testers-syllabus.pdf',
    'API Security Testing' => 'api-security-testing-syllabus.pdf',
    'Automation Framework Design Training' => 'automation-framework-design-syllabus.pdf',
    'AWS Training' => 'AWS-DevOps-syllabus.pdf',
    'Azure Training' => 'Azure-traning-syllabus.pdf', // Note: actual file has typo
    'GCP Training' => 'gcp-training-syllabus.pdf',
    'Cloud Certification Training' => 'cloud-certification-training-syllabus.pdf',
    'DevOps Training' => 'devops-training-syllabus.pdf',
    'Linux Training' => 'linux-training-syllabus.pdf',
    'Git & GitHub Training' => 'git-github-training-syllabus.pdf',
    'CI/CD Jenkins Training' => 'cicd-jenkins-training-syllabus.pdf',
    'Docker Training' => 'docker-training-syllabus.pdf',
    'Kubernetes Training' => 'kubernetes-training-syllabus.pdf',
    'Terraform Training' => 'terraform-training-syllabus.pdf',
    'Ansible Training' => 'ansible-training-syllabus.pdf',
    'DevSecOps Training' => 'devsecops-training-syllabus.pdf',
    'Monitoring & Observability Training' => 'monitoring-observability-training-syllabus.pdf',
    'React Training' => 'react-training-syllabus.pdf',
    'MERN Full-Stack Training' => 'mern-fullstack-training-syllabus.pdf',
    'Java Full-Stack Training' => 'java-fullstack-training-syllabus.pdf',
    'Python Full-Stack Training' => 'Python-Full-Stack-Training-syllabus.pdf',
    'Dot NET Full-Stack Training' => 'DOT-NET-Full-Stack-Training-syllabus.pdf',
    'Java Programming' => 'java-programming-syllabus.pdf',
    'Python Programming' => 'python-programming-syllabus.pdf',
    'JavaScript Programming' => 'javascript-programming-syllabus.pdf',
    'C Programming' => 'c-programming-syllabus.pdf',
    'C++ Programming' => 'cpp-programming-syllabus.pdf',
    'Advanced Python Training' => 'advanced-python-training-syllabus.pdf',
    'Python with Django Training' => 'python-django-training-syllabus.pdf',
    'Python with Flask Training' => 'python-flask-training-syllabus.pdf',
    'Data Engineering Training' => 'Data-Engineering-syllabus.pdf',
    'Big Data Training' => 'big-data-training-syllabus.pdf',
    'Cloud Data Engineering Training' => 'cloud-data-engineering-training-syllabus.pdf',
    'Power Apps Training' => 'power-apps-training-syllabus.pdf',
    'Power Automate Training' => 'power-automate-training-syllabus.pdf',
    'Power BI Training' => 'power-bi-training-syllabus.pdf',
    'React Native Training' => 'react-native-training-syllabus.pdf',
    'Flutter Training' => 'flutter-training-syllabus.pdf',
    'Android App Development (Basics)' => 'android-app-development-syllabus.pdf',
    'UI/UX Design Training' => 'UI-UX-Design-Syllabus.pdf',
    'Figma Design Training' => 'figma-design-training-syllabus.pdf'
];

try {
    // Store in database (if available) - skip if PDO not available
    if (extension_loaded('pdo_mysql')) {
        try {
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
        } catch (Exception $dbError) {
            // Log DB error but continue - email is more important
            error_log("Database error (continuing anyway): " . $dbError->getMessage());
        }
    } else {
        error_log("PDO MySQL driver not loaded - skipping database insert");
    }

    // Always use Chrompet email
    $adminEmail = "chrompet.oranium@gmail.com";
    $adminPass = "whvr flwl frjh iozc";

    // Get PDF path - check actual file names in syllabi folder
    $syllabusPdfFile = $courseSyllabusMap[$input['course']] ?? null;
    $syllabusPdfPath = null;
    $pdfExists = false;
    
    if ($syllabusPdfFile) {
        $syllabusPdfPath = __DIR__ . '/../syllabi/' . $syllabusPdfFile;
        $pdfExists = file_exists($syllabusPdfPath);
        
        if (!$pdfExists) {
            error_log("PDF not found: $syllabusPdfPath");
        }
    }

    // Send emails using PHPMailer (supports attachments unlike cURL SMTP)
    $customerMailSent = false;
    $mailError = '';
    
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
        $mail->Debugoutput = function($str, $level) { error_log("PHPMailer Syllabus: $str"); };
        $mail->Timeout = 30;
        
        // Email settings
        $mail->setFrom($adminEmail, 'Oranium Tech');
        $mail->addAddress($input['email'], $input['fullName']);
        $mail->isHTML(false);
        $mail->Subject = "Your Course Syllabus - {$input['course']}";
        
        $emailBody = "Hi {$input['fullName']},

Thank you for your interest in {$input['course']} at Oranium Tech!

" . ($pdfExists ? "Please find the detailed course syllabus attached to this email." : "We're preparing your syllabus and will send it shortly.") . "

Our team will contact you soon.

Best Regards,
Oranium Tech Team
Chennai - Chrompet & Velachery";

        $mail->Body = $emailBody;
        
        // Attach PDF if exists
        if ($pdfExists) {
            $mail->addAttachment($syllabusPdfPath, $input['course'] . ' - Syllabus.pdf');
            error_log("PDF attached: " . $syllabusPdfPath);
        } else {
            error_log("PDF not found for course: {$input['course']}");
        }
        
        // Send customer email
        $customerMailSent = $mail->send();
        error_log("Syllabus email to {$input['email']}: SUCCESS");
        
        // Send admin notification (no attachment - plain text only)
        if ($customerMailSent) {
            $adminMail = new PHPMailer(true);
            $adminMail->isSMTP();
            $adminMail->Host = 'smtp.gmail.com';
            $adminMail->SMTPAuth = true;
            $adminMail->Username = $adminEmail;
            $adminMail->Password = $adminPass;
            $adminMail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            $adminMail->Port = 465;
            $adminMail->SMTPDebug = 2;
            $adminMail->Debugoutput = function($str, $level) { error_log("PHPMailer Syllabus Admin: $str"); };
            $adminMail->Timeout = 30;
            
            $adminMail->setFrom($adminEmail, 'Oranium Tech');
            $adminMail->addAddress($adminEmail);
            $adminMail->isHTML(false);
            $adminMail->Subject = "New Syllabus Request - {$input['course']}";
            
            $adminBody = "New Syllabus Request:

Name: {$input['fullName']}
Email: {$input['email']}
Mobile: {$input['mobile']}
Course: {$input['course']}
PDF Sent: " . ($pdfExists ? 'Yes' : 'No');
            
            $adminMail->Body = $adminBody;
            $adminMail->send();
            error_log("Admin notification sent to $adminEmail");
        }
        
    } catch (Exception $e) {
        $mailError = $e->getMessage();
        error_log("PHPMailer Error: " . $mailError);
        
        // Log detailed error for debugging
        if (strpos($mailError, 'authenticate') !== false) {
            error_log("SMTP Authentication failed - Check Gmail app password and 2FA settings");
            error_log("Using credentials: $adminEmail");
        }
        
        $customerMailSent = false;
    }
    
    // Return success only if email was sent, otherwise return error
    if ($customerMailSent) {
        echo json_encode([
            'success' => true, 
            'message' => 'Syllabus has been sent to your mail'
        ]);
    } else {
        echo json_encode([
            'success' => false, 
            'message' => 'Submission failed. Please try again or contact us directly.',
            'error' => $mailError ?: 'Email sending failed'
        ]);
    }

} catch (Exception $e) {
    error_log("Syllabus error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>
