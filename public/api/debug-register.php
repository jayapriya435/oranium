<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

// Log everything for debugging
$log = "=== DEBUG LOG ===\n";
$log .= "Time: " . date('Y-m-d H:i:s') . "\n";
$log .= "Input data: " . print_r($input, true) . "\n";

if (!$input) {
    $log .= "ERROR: Invalid JSON data\n";
    file_put_contents('debug.log', $log, FILE_APPEND);
    echo json_encode(['error' => 'Invalid JSON data']);
    exit;
}

// Database configuration
$host = 'localhost';
$dbname = 'a1637ue8_register';
$username = 'a1637ue8_admin';
$password = '';

$log .= "DB Config - Host: $host, DB: $dbname, User: $username\n";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $log .= "Database connected successfully\n";
    
    // Check if table exists
    $tableCheck = $pdo->query("SHOW TABLES LIKE 'registrations'");
    if ($tableCheck->rowCount() == 0) {
        $log .= "ERROR: Table 'registrations' does not exist\n";
        file_put_contents('debug.log', $log, FILE_APPEND);
        echo json_encode(['error' => 'Table does not exist']);
        exit;
    }
    
    $log .= "Table 'registrations' exists\n";
    
    $stmt = $pdo->prepare("INSERT INTO registrations (full_name, mobile, email, location, category, course, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())");
    
    $data = [
        $input['fullName'] ?? '',
        $input['mobile'] ?? '',
        $input['email'] ?? '',
        $input['location'] ?? '',
        $input['category'] ?? '',
        $input['course'] ?? ''
    ];
    
    $log .= "Data to insert: " . print_r($data, true) . "\n";
    
    $result = $stmt->execute($data);
    
    if ($result) {
        $insertId = $pdo->lastInsertId();
        $log .= "Insert successful, ID: $insertId, Affected rows: " . $stmt->rowCount() . "\n";
        file_put_contents('debug.log', $log, FILE_APPEND);
        echo json_encode(['success' => true, 'message' => 'Registration saved successfully', 'id' => $insertId]);
    } else {
        $log .= "Insert failed\n";
        file_put_contents('debug.log', $log, FILE_APPEND);
        echo json_encode(['error' => 'Failed to save registration']);
    }
    
} catch(PDOException $e) {
    $log .= "Database error: " . $e->getMessage() . "\n";
    file_put_contents('debug.log', $log, FILE_APPEND);
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>