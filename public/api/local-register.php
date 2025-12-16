<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON data']);
    exit;
}

// Save to local file for now
$data = [
    'timestamp' => date('Y-m-d H:i:s'),
    'fullName' => $input['fullName'] ?? '',
    'mobile' => $input['mobile'] ?? '',
    'email' => $input['email'] ?? '',
    'location' => $input['location'] ?? '',
    'category' => $input['category'] ?? '',
    'course' => $input['course'] ?? ''
];

$file = 'registrations.txt';
$line = implode(' | ', $data) . "\n";

if (file_put_contents($file, $line, FILE_APPEND | LOCK_EX)) {
    echo json_encode(['success' => true, 'message' => 'Registration saved locally']);
} else {
    echo json_encode(['error' => 'Failed to save registration']);
}
?>