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

    // Nếu khách chọn hủy lịch cũ để đặt lịch mới
    if (!empty($data["replace_booking_id"])) {

        // Hủy lịch cũ
        $consult->cancelBooking($data["replace_booking_id"]);

        // Tạo lịch mới
        $result = $consult->create($data);

        echo json_encode([
            "success" => $result,
            "message" => $result
                ? "Đã hủy lịch cũ và đặt lịch tư vấn mới thành công."
                : "Không thể tạo lịch mới."
        ]);

        exit;
    } else {

        // Kiểm tra khách đã có lịch cùng ngày + cùng giờ chưa
        $booking = $consult->checkDuplicateBooking(
            $data["phone"],
            $data["booking_date"],
            $data["booking_time"]
        );

        if ($booking) {

            echo json_encode([
                "success" => false,
                "duplicate" => true,
                "booking_id" => $booking["id"],
                "message" => "Bạn đã có lịch tư vấn trong khung giờ này. Bạn muốn giữ lịch cũ hay hủy lịch cũ để đặt lịch mới?"
            ]);

            exit;
        }
    }

    // Tạo lịch mới
    $result = $consult->create($data);

    echo json_encode([
        "success" => $result,
        "message" => $result
            ? "Đăng ký tư vấn thành công."
            : "Đăng ký tư vấn thất bại."
    ]);
}