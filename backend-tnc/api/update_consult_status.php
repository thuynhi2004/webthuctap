<?php
/*
require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

$data = json_decode(file_get_contents("php://input"));

$id = $data->id;
$status = $data->status;

// Chỉ kiểm tra khi admin bấm Chấp nhận
if ($status == "approved") {

    // Lấy thông tin lịch cần duyệt
    $booking = $consult->getById($id);

    if (!$booking) {
        echo json_encode([
            "success" => false,
            "message" => "Không tìm thấy lịch tư vấn."
        ]);
        exit;
    }

    // Kiểm tra số lịch cùng ngày + giờ + khác sản phẩm
    $totalSlot = $consult->countApprovedByTime(
        $booking["booking_date"],
        $booking["booking_time"]
    );

    if ($totalSlot >= 5) {
        echo json_encode([
            "success" => false,
            "message" => "Khung giờ này đã đủ 5 khách tư vấn."
        ]);
        exit;
    }

    // Kiểm tra cùng sản phẩm + cùng ngày + giờ
    $totalProduct = $consult->countApprovedByTimeAndProduct(
        $booking["booking_date"],
        $booking["booking_time"],
        $booking["product_id"]
    );

    if ($totalProduct >= 3) {
        echo json_encode([
            "success" => false,
            "message" => "Sản phẩm này tại khung giờ trên đã đủ 3 khách tư vấn."
        ]);
        exit;
    }
}

// Nếu không vi phạm thì cập nhật trạng thái
$result = $consult->updateStatus($id, $status);

echo json_encode([
    "success" => $result,
    "message" => $result
        ? "Cập nhật trạng thái thành công."
        : "Không thể cập nhật trạng thái."

]);*/

require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

$data = json_decode(file_get_contents("php://input"));

$id = $data->id;
$status = $data->status;

// Chỉ kiểm tra khi chuyển sang trạng thái Đã phân công
if ($status == "assigned") {

    // Lấy thông tin lịch
    $booking = $consult->getById($id);

    if (!$booking) {
        echo json_encode([
            "success" => false,
            "message" => "Không tìm thấy lịch tư vấn."
        ]);
        exit;
    }

    // Kiểm tra tổng số khách cùng khung giờ
    $totalSlot = $consult->countApprovedByTime(
        $booking["booking_date"],
        $booking["booking_time"]
    );

    if ($totalSlot >= 5) {
        echo json_encode([
            "success" => false,
            "message" => "Khung giờ này đã đủ 5 khách tư vấn."
        ]);
        exit;
    }

    // Kiểm tra số khách cùng sản phẩm
    $totalProduct = $consult->countApprovedByTimeAndProduct(
        $booking["booking_date"],
        $booking["booking_time"],
        $booking["product_id"]
    );

    if ($totalProduct >= 3) {
        echo json_encode([
            "success" => false,
            "message" => "Sản phẩm này tại khung giờ trên đã đủ 3 khách tư vấn."
        ]);
        exit;
    }
}

// Cập nhật trạng thái
$result = $consult->updateStatus($id, $status);

echo json_encode([
    "success" => $result,
    "message" => $result
        ? "Cập nhật trạng thái thành công."
        : "Không thể cập nhật trạng thái."
]);