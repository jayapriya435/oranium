<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>Testing Email Send</h1>";

$to = "chrompet.oranium@gmail.com"; // Send to yourself for testing
$from = "chrompet.oranium@gmail.com";
$password = "lzlh fuxr zjmr ifse";
$subject = "Test Email from Syllabus Form";
$body = "This is a test email. If you receive this, the email system works!";

$message = "From: Oranium Tech <$from>\r\n";
$message .= "To: <$to>\r\n";
$message .= "Subject: $subject\r\n";
$message .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$message .= $body;

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "smtps://smtp.gmail.com:465");
curl_setopt($ch, CURLOPT_USE_SSL, CURLUSESSL_ALL);
curl_setopt($ch, CURLOPT_USERNAME, $from);
curl_setopt($ch, CURLOPT_PASSWORD, $password);
curl_setopt($ch, CURLOPT_MAIL_FROM, $from);
curl_setopt($ch, CURLOPT_MAIL_RCPT, array($to));
curl_setopt($ch, CURLOPT_READDATA, fopen('data://text/plain,' . $message, 'r'));
curl_setopt($ch, CURLOPT_UPLOAD, true);
curl_setopt($ch, CURLOPT_VERBOSE, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);

echo "<p>Attempting to send email...</p>";

$result = curl_exec($ch);
$error = curl_error($ch);
$info = curl_getinfo($ch);

curl_close($ch);

echo "<h2>Results:</h2>";
echo "<p>Result: " . ($result ? 'SUCCESS' : 'FAILED') . "</p>";
echo "<p>Error: " . ($error ? $error : 'None') . "</p>";
echo "<p>Response Code: " . $info['http_code'] . "</p>";
echo "<pre>";
print_r($info);
echo "</pre>";

if ($result && empty($error)) {
    echo "<h3 style='color: green;'>✓ Email sent successfully! Check your inbox at $to</h3>";
} else {
    echo "<h3 style='color: red;'>✗ Email failed to send</h3>";
}
?>
