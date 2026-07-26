<?php
/*khách hàng hủy đặt lịch*/
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../config/Database.php";

$db = (new Database())->connect();

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;

if (!$id) {
    echo json_encode([
        "success" => false,
        "message" => "Thiếu mã lịch tư vấn."
    ]);
    exit;
}

/* Lấy thông tin lịch */

$sql = "
SELECT
    status,
    booking_date,
    booking_time
FROM consult_requests
WHERE id = ?
";

$stmt = $db->prepare($sql);
$stmt->execute([$id]);

$booking = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$booking) {
    echo json_encode([
        "success" => false,
        "message" => "Không tìm thấy lịch tư vấn."
    ]);
    exit;
}

/* Chỉ cho hủy khi đang chờ xác nhận hoặc đã xác nhận */

if (
    $booking["status"] != "waiting" &&
    $booking["status"] != "assigned"
) {
    echo json_encode([
        "success" => false,
        "message" => "Lịch tư vấn không thể hủy."
    ]);
    exit;
}

/* Kiểm tra thời gian */

$bookingTime = strtotime(
    $booking["booking_date"] . " " . $booking["booking_time"]
);

$now = time();

/* Phải còn ít nhất 1 giờ */

if (($bookingTime - $now) < 3600) {

    echo json_encode([
        "success" => false,
        "message" => "Chỉ được hủy trước giờ tư vấn ít nhất 1 giờ."
    ]);
    exit;
}

/* Cập nhật trạng thái */

$update = $db->prepare("
    UPDATE consult_requests
    SET status = 'cancelled'
    WHERE id = ?
");

$update->execute([$id]);

echo json_encode([
    "success" => true,
    "message" => "Đã hủy lịch tư vấn thành công."
]);