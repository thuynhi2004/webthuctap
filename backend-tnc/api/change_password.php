<?php

include "config_api.php";

include "../config/Database.php";
include "../models/UserCls.php";

$db = new Database();
$conn = $db->connect();

$user = new UserCls($conn);

$data = json_decode(file_get_contents("php://input"));

$user_id = $data->user_id ?? "";
$old_password = $data->old_password ?? "";
$new_password = $data->new_password ?? "";

if (
    empty($user_id) ||
    empty($old_password) ||
    empty($new_password)
) {

    echo json_encode([
        "success" => false,
        "message" => "Vui lòng nhập đầy đủ thông tin."
    ]);

    exit;
}

// Lấy thông tin user
$sql = "SELECT *
        FROM users
        WHERE id = :id";

$stmt = $conn->prepare($sql);
$stmt->bindParam(":id", $user_id);
$stmt->execute();

$userData = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$userData) {

    echo json_encode([
        "success" => false,
        "message" => "Không tìm thấy tài khoản."
    ]);

    exit;
}

// Kiểm tra mật khẩu cũ
if (!password_verify($old_password, $userData["password"])) {

    echo json_encode([
        "success" => false,
        "message" => "Mật khẩu hiện tại không đúng."
    ]);

    exit;
}

// Hash mật khẩu mới
$newPasswordHash = password_hash(
    $new_password,
    PASSWORD_DEFAULT
);

// Cập nhật
$result = $user->changePassword(
    $user_id,
    $newPasswordHash
);

if ($result) {

    echo json_encode([
        "success" => true,
        "message" => "Đổi mật khẩu thành công."
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Không thể đổi mật khẩu."
    ]);
}