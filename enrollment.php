<?php
require 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

session_start();

$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $course = $_POST['course'] ?? '';
    $experience = $_POST['experience'] ?? '';
        if ($name && $email && $phone && $course && $experience) {
        $enrollment = [
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'course' => $course,
            'experience' => $experience,
            'timestamp' => date('Y-m-d H:i:s')
        ];
        
        // Save to JSON file
        $enrollments = [];
        if (file_exists('enrollments.json')) {
            $enrollments = json_decode(file_get_contents('enrollments.json'), true) ?? [];
        }
        
        $enrollments[] = $enrollment;
        file_put_contents('enrollments.json', json_encode($enrollments, JSON_PRETTY_PRINT));
        
        // Send emails using PHPMailer
        $mail = new PHPMailer(true);
        
        try {
            // Server settings
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->SMTPAuth = true;
            $mail->Username = 'oraniumtech@gmail.com';
            $mail->Password = 'your_app_password_here'; // Replace with your app password
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = 587;
            
            // Send thank you email to user
            $mail->setFrom('oraniumtech@gmail.com', 'Oranium Tech');
            $mail->addAddress($email);
            $mail->isHTML(true);
            $mail->Subject = 'Thanks for reaching out - Oranium';
            $mail->Body = "
                Dear $name,<br><br>
                Thanks for reaching out! We have received your enrollment request for $course.<br><br>
                Our team will review your application and get back to you soon.<br><br>
                Best regards,<br>
                Oranium Team<br>
            ";
            $mail->send();
            
            // Send admin notification
            $mail->clearAddresses();
            $mail->addAddress('oraniumtech@gmail.com');
            $mail->Subject = "New Course Enrollment - $course";
            $mail->Body = "
                <b>New Enrollment Details:</b><br>
                <b>Name:</b> $name<br>
                <b>Email:</b> $email<br>
                <b>Phone:</b> $phone<br>
                <b>Course:</b> $course<br>
                <b>Experience:</b> $experience<br>
                <b>Date:</b> " . date('Y-m-d H:i:s') . "<br>
            ";
            $mail->send();
        } catch (Exception $e) {
            error_log("Email error: {$mail->ErrorInfo}");
        }
        
        $message = 'Enrollment submitted successfully!';
        $messageType = 'success';
        
        // Clear form data
        $_POST = [];
    } else {
        $message = 'Please fill in all fields.';
        $messageType = 'error';
    }
}

$courses = [
    'Full Stack Development',
    'Data Science',
    'Machine Learning',
    'Cloud Computing',
    'Cybersecurity',
    'Mobile App Development'
];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Course Enrollment</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f3f4f6; }
        .container { max-width: 500px; margin: 2rem auto; padding: 2rem; background-color: #f8fafc; border-radius: 8px; }
        h2 { text-align: center; margin-bottom: 1.5rem; color: #374151; }
        .form-group { margin-bottom: 1rem; }
        input, select { width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 4px; font-size: 1rem; box-sizing: border-box; }
        button { width: 100%; padding: 0.75rem; background-color: #10b981; color: white; border: none; border-radius: 4px; font-size: 1rem; cursor: pointer; }
        button:hover { background-color: #059669; }
        .message { text-align: center; margin-top: 1rem; padding: 0.5rem; border-radius: 4px; }
        .success { color: #10b981; background-color: #d1fae5; }
        .error { color: #ef4444; background-color: #fee2e2; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Course Enrollment</h2>
        
        <form method="POST">
            <div class="form-group">
                <input type="text" name="name" placeholder="Full Name" value="<?= htmlspecialchars($_POST['name'] ?? '') ?>" required>
            </div>
            
            <div class="form-group">
                <input type="email" name="email" placeholder="Email Address" value="<?= htmlspecialchars($_POST['email'] ?? '') ?>" required>
            </div>
            
            <div class="form-group">
                <input type="tel" name="phone" placeholder="Phone Number" value="<?= htmlspecialchars($_POST['phone'] ?? '') ?>" required>
            </div>
            
            <div class="form-group">
                <select name="course" required>
                    <option value="">Select a Course</option>
                    <?php foreach ($courses as $course): ?>
                        <option value="<?= htmlspecialchars($course) ?>" <?= ($_POST['course'] ?? '') === $course ? 'selected' : '' ?>>
                            <?= htmlspecialchars($course) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
            
            <div class="form-group">
                <select name="experience" required>
                    <option value="">Experience Level</option>
                    <option value="beginner" <?= ($_POST['experience'] ?? '') === 'beginner' ? 'selected' : '' ?>>Beginner</option>
                    <option value="intermediate" <?= ($_POST['experience'] ?? '') === 'intermediate' ? 'selected' : '' ?>>Intermediate</option>
                    <option value="advanced" <?= ($_POST['experience'] ?? '') === 'advanced' ? 'selected' : '' ?>>Advanced</option>
                </select>
            </div>
            
            <button type="submit">Enroll Now</button>
        </form>
        
        <?php if ($message): ?>
            <div class="message <?= $messageType ?>">
                <?= htmlspecialchars($message) ?>
            </div>
        <?php endif; ?>
    </div>
</body>
</html>