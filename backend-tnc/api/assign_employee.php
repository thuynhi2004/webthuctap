<?php
/* Phân công nhân viên */

require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

$data = json_decode(file_get_contents("php://input"), true);

// Kiểm tra dữ liệu đầu vào
if (
    empty($data["id"]) ||
    empty($data["employee_id"])
) {
    echo json_encode([
        "success" => false,
        "message" => "Thiếu thông tin phân công."
    ]);
    exit;
}

$id = $data["id"];
$employee_id = $data["employee_id"];

// Kiểm tra trạng thái lịch tư vấn
$stmt = $conn->prepare("
    SELECT status
    FROM consult_requests
    WHERE id = ?
");
$stmt->execute([$id]);

$booking = $stmt->fetch(PDO::FETCH_ASSOC);

// Không tìm thấy lịch
if (!$booking) {
    echo json_encode([
        "success" => false,
        "message" => "Không tìm thấy lịch tư vấn."
    ]);
    exit;
}

// Không cho phân công nếu đã hủy hoặc hoàn thành
if (
    $booking["status"] === "cancelled" ||
    $booking["status"] === "completed"
) {
    echo json_encode([
        "success" => false,
        "message" => "Không thể phân công lịch đã hủy hoặc đã hoàn thành."
    ]);
    exit;
}

// Tiến hành phân công
$result = $consult->assignEmployee(
    $id,
    $employee_id
);

echo json_encode([
    "success" => $result,
    "message" => $result
        ? "Phân công nhân viên thành công."
        : "Phân công thất bại."
]);