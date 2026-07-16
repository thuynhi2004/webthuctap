<?php
/*khách gửi đặt lịch*/
require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    // Kiểm tra khách đã có lịch cùng ngày + cùng giờ chưa
    $total = $consult->checkDuplicateBooking(
        $data["phone"],
        $data["booking_date"],
        $data["booking_time"]
    );

    if ($total > 0) {
        echo json_encode([
            "success" => false,
            "message" => "Bạn đã có lịch tư vấn trong khung giờ này."
        ]);
        exit;
    }

    // Tạo lịch
    $result = $consult->create($data);

    echo json_encode([
        "success" => $result,
        "message" => $result
            ? "Đăng ký tư vấn thành công."
            : "Đăng ký tư vấn thất bại."
    ]);
}