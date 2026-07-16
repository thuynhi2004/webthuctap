<?php

include "config_api.php";

include "../config/Database.php";

include "../models/UserCls.php";

require "../PHPMailer/Exception.php";
require "../PHPMailer/PHPMailer.php";
require "../PHPMailer/SMTP.php";

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$db = new Database();

$conn = $db->connect();

$user = new UserCls($conn);

$data = json_decode(file_get_contents("php://input"));

$name = $data->name;
$email = $data->email;
$phone = $data->phone;
$password = $data->password;

if ($user->checkEmail($email)) {

    echo json_encode([
        "success" => false,
        "message" => "Email đã tồn tại"
    ]);

    exit;
}

if ($user->checkPhone($phone)) {

    echo json_encode([
        "success" => false,
        "message" => "Số điện thoại đã tồn tại"
    ]);

    exit;
}

$otp = rand(100000, 999999);

$password = password_hash(
    $password,
    PASSWORD_DEFAULT
);

$user->register(
    $name,
    $email,
    $phone,
    $password,
    $otp
);

$mail = new PHPMailer(true);

try {

    $mail->isSMTP();

    $mail->Host = "smtp.gmail.com";

    $mail->SMTPAuth = true;

    $mail->Username = "tnhi26781@gmail.com";

    $mail->Password = "qqsx nuco nagl lyyq";

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;

    $mail->Port = 587;

    $mail->CharSet = "UTF-8";

    $mail->setFrom(
        "tnhi26781@gmail.com",
        "SME Viettel"
    );

    $mail->addAddress($email);

    $mail->Subject = "Mã OTP xác thực tài khoản";

    $mail->Body =
        "Xin chào,\n\n" .
        "Mã OTP xác thực tài khoản SME Viettel của bạn là: " .
        $otp .
        "\n\nOTP có hiệu lực trong 5 phút.";

    $mail->send();

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => $mail->ErrorInfo
    ]);

    exit;
}

echo json_encode([
    "success" => true
]);