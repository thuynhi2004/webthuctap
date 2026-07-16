<?php
/*lưu thông tin vào csdl*/
require_once "../config/Database.php";
require_once "config_api.php";

$data = json_decode(file_get_contents("php://input"), true);

$db = new Database();
$conn = $db->connect();

$sql = "
    INSERT INTO contacts(user_id, content)
    VALUES(?, ?)
";

$stmt = $conn->prepare($sql);

$result = $stmt->execute([
    $data["user_id"],
    $data["content"]
]);

echo json_encode([
    "success" => $result
]);