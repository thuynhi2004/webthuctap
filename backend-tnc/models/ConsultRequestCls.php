<?php

class ConsultRequestCls {

    private $conn;
    private $table = "consult_requests";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create($data) {

        $sql = "
            INSERT INTO {$this->table}
            (
                full_name,
                phone,
                company_name,
                company_email,
                booking_date,
                booking_time,
                product_id,
                am_code,
                broker_code
            )
            VALUES
            (
                :full_name,
                :phone,
                :company_name,
                :company_email,
                :booking_date,
                :booking_time,
                :product_id,
                :am_code,
                :broker_code
            )
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            ':full_name' => $data['full_name'],
            ':phone' => $data['phone'],
            ':company_name' => $data['company_name'],
            ':company_email' => $data['company_email'],
            ':booking_date'  => $data['booking_date'],
            ':booking_time'  => $data['booking_time'],
            ':product_id' => $data['product_id'],
            ':am_code' => $data['am_code'],
            ':broker_code' => $data['broker_code']
        ]);
    }

    public function getAll() {

        $sql = "
            SELECT
                c.*,
                p.name AS product_name
            FROM consult_requests c
            LEFT JOIN products p
                ON c.product_id = p.id
            ORDER BY c.id DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateStatus($id, $status) {

        $sql = "
            UPDATE consult_requests
            SET status = ?
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $status,
            $id
        ]);
    }

    //kiểm tra số lịch cùng giờ
    public function countApprovedByTime($date, $time)
    {
        $sql = "
            SELECT COUNT(*) AS total
            FROM consult_requests
            WHERE booking_date = ?
            AND booking_time = ?
            AND status = 'approved'
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$date, $time]);

        return $stmt->fetch(PDO::FETCH_ASSOC)["total"];
    }

    //kiểm tra cùng giờ + cùng sản phẩm
    public function countApprovedByTimeAndProduct($date, $time, $productId)
    {
        $sql = "
            SELECT COUNT(*) AS total
            FROM consult_requests
            WHERE booking_date = ?
            AND booking_time = ?
            AND product_id = ?
            AND status = 'approved'
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([
            $date,
            $time,
            $productId
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC)["total"];
    }

    public function getById($id)
    {
        $sql = "
            SELECT *
            FROM consult_requests
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function checkDuplicateBooking($phone, $date, $time)
    {
        $sql = "
            SELECT COUNT(*) AS total
            FROM consult_requests
            WHERE phone = ?
            AND booking_date = ?
            AND booking_time = ?
            AND status IN ('pending', 'approved')
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([
            $phone,
            $date,
            $time
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC)["total"];
    }

}