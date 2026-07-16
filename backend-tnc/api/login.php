<?php

include "config_api.php";

include "../config/Database.php";

include "../models/UserCls.php";

$db = new Database();
$conn = $db->connect();

$user = new UserCls($conn);

$data = json_decode(file_get_contents("php://input"));

$phone = $data->phone;
$password = $data->password;

$userData = $user->login($phone);

if (!$userData) {
    echo json_encode([
        "success" => false,
        "message" => "Tài khoản chưa xác thực hoặc không tồn tại"
    ]);
    exit;
}

if (!password_verify($password, $userData["password"])) {

    echo json_encode([
        "success" => false,
        "message" => "Sai mật khẩu"
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "user" => [
        "id" => $userData["id"],
        "name" => $userData["name"],
        "email" => $userData["email"],
        "phone" => $userData["phone"],
        "role" => $userData["role"]
    ]
]);