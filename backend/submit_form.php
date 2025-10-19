<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

// Validate input
$required_fields = ['fullName', 'mobile', 'email', 'category', 'course'];
foreach ($required_fields as $field) {
    if (empty($input[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Field $field is required"]);
        exit;
    }
}

$fullName = trim($input['fullName']);
$mobile = trim($input['mobile']);
$email = trim($input['email']);
$category = trim($input['category']);
$course = trim($input['course']);

// Database connection
try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Insert into database
    $stmt = $pdo->prepare("INSERT INTO registrations (full_name, mobile, email, category, course, created_at) VALUES (?, ?, ?, ?, ?, NOW())");
    $stmt->execute([$fullName, $mobile, $email, $category, $course]);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
    exit;
}

// Send email
$subject = "New Course Registration - $fullName";
$message = "
New course registration received:

Name: $fullName
Mobile: $mobile
Email: $email
Category: $category
Course: $course
Date: " . date('Y-m-d H:i:s') . "
";

$headers = "From: $smtp_username\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($admin_email, $subject, $message, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Registration successful']);
} else {
    echo json_encode(['success' => true, 'message' => 'Registration saved but email failed']);
}
?>