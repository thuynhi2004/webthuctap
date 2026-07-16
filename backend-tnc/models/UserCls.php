<?php

class UserCls {

    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    // kiểm tra email tồn tại
    public function checkEmail($email) {

        $sql = "
            SELECT id
            FROM users
            WHERE email = ?
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$email]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // kiểm tra số điện thoại
    public function checkPhone($phone) {

        $sql = "
            SELECT id
            FROM users
            WHERE phone = ?
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$phone]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // đăng ký tài khoản
    public function register(
        $name,
        $email,
        $phone,
        $password,
        $otp
    ) {
        $sql = "
            INSERT INTO users
            (name, email, phone, password, otp)
            VALUES (?, ?, ?, ?, ?)
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $name,
            $email,
            $phone,
            $password,
            $otp
        ]);
    }

    // xác thực OTP
    public function verifyOtp($email, $otp) {

        $sql = "
            UPDATE users
            SET is_verified = 1,
                otp = NULL
            WHERE email = ?
            AND otp = ?
            AND is_verified = 0
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([
            $email,
            $otp
        ]);

        return $stmt->rowCount() > 0;
    }

    // đăng nhập
    public function login($phone) {

        $sql = "
            SELECT *
            FROM users
            WHERE phone = ?
            AND is_verified = 1
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$phone]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    //đổi mật khẩu
    public function changePassword($user_id, $newPassword)
    {
        $sql = "UPDATE users
                SET password = :password
                WHERE id = :id";

        $stmt = $this->conn->prepare($sql);

        $stmt->bindParam(":password", $newPassword);
        $stmt->bindParam(":id", $user_id);

        return $stmt->execute();
    }

    
}