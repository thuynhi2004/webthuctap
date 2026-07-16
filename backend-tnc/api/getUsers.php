<?php
include "../config/Database.php";

$database = new Database();
$conn = $database->connect();

$sql = "SELECT id, name, email, phone
        FROM users
        WHERE role = 'customer'
        ORDER BY id ASC";

$stmt = $conn->prepare($sql);
$stmt->execute();

$data = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($data);