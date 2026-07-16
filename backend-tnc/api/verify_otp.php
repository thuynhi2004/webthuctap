<?php

include "config_api.php";

include "../config/Database.php";

include "../models/UserCls.php";

$db = new Database();

$conn = $db->connect();

$user = new UserCls($conn);

$data = json_decode(
    file_get_contents("php://input")
);

$email = $data->email;

$otp = $data->otp;

if ($user->verifyOtp($email, $otp)) {

    echo json_encode([
        "success" => true
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "OTP không chính xác"
    ]);
}