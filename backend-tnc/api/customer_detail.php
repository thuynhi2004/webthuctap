<?php
//tab khách hàng - admin dashboard

require_once "../config/Database.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$userId = $_GET["user_id"] ?? 0;

if (!$userId) {
    echo json_encode([
        "success" => false,
        "message" => "Thiếu user_id"
    ]);
    exit;
}

/* Thông tin khách hàng */
$stmt = $conn->prepare("
    SELECT id, name, email, phone, created_at
    FROM users
    WHERE id = ?
");
$stmt->execute([$userId]);
$customer = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$customer) {
    echo json_encode([
        "success" => false,
        "message" => "Không tìm thấy khách hàng"
    ]);
    exit;
}

/* Danh sách đặt lịch
   Vì bảng consult_requests không có user_id
   nên nối bằng số điện thoại */
$stmt = $conn->prepare("
    SELECT
        c.*,
        p.name AS product_name
    FROM consult_requests c
    LEFT JOIN products p
        ON p.id = c.product_id
    WHERE c.phone = ?
    ORDER BY c.created_at DESC
");
$stmt->execute([$customer["phone"]]);
$bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);

/* Danh sách liên hệ */
$stmt = $conn->prepare("
    SELECT *
    FROM contacts
    WHERE user_id = ?
    ORDER BY created_at DESC
");
$stmt->execute([$userId]);
$contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);

/* Danh sách đánh giá */
$stmt = $conn->prepare("
    SELECT
        r.*,
        p.name AS product_name
    FROM reviews r
    LEFT JOIN products p
        ON p.id = r.product_id
    WHERE r.user_id = ?
    ORDER BY r.created_at DESC
");
$stmt->execute([$userId]);
$reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    "success" => true,
    "customer" => $customer,
    "bookings" => $bookings,
    "contacts" => $contacts,
    "reviews" => $reviews
]);