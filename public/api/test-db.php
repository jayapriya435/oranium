<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Test database connection
$host = 'oraniumtech.com';
$dbname = 'a1637ue8_register';
$username = 'a1637ue8_admin';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    echo json_encode(['success' => true, 'message' => 'Database connected successfully']);
} catch(PDOException $e) {
    echo json_encode(['error' => 'Connection failed: ' . $e->getMessage()]);
}
?>