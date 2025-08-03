<?php
require 'db_config.php';

$location = $_GET['location'] ?? '';

if (!$location) {
    echo json_encode(['error' => 'Location required']);
    exit;
}

$stmt = $pdo->prepare("SELECT AVG(price) as avg_price, MIN(price) as min_price, MAX(price) as max_price FROM listings WHERE location LIKE ?");
$stmt->execute(["%$location%"]);
$data = $stmt->fetch(PDO::FETCH_ASSOC);

echo json_encode($data);
