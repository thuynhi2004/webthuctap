<?php
/*Lấy danh sách nhân viên*/

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

require_once("../config/Database.php");

$db = new Database();
$conn = $db->connect();

try {

    $sql = "SELECT id, name
            FROM users
            WHERE role = 'nhanvien'
            ORDER BY name ASC";

    $stmt = $conn->prepare($sql);
    $stmt->execute();

    $employees = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($employees);

} catch (PDOException $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}