<?php
/*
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

}*/
class ConsultRequestCls
{
    private $conn;
    private $table = "consult_requests";

    public function __construct($db)
    {
        $this->conn = $db;
    }

    /* Khách gửi đặt lịch */
    public function create($data)
    {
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
            ":full_name"      => $data["full_name"],
            ":phone"          => $data["phone"],
            ":company_name"   => $data["company_name"],
            ":company_email"  => $data["company_email"],
            ":booking_date"   => $data["booking_date"],
            ":booking_time"   => $data["booking_time"],
            ":product_id"     => $data["product_id"],
            ":am_code"        => $data["am_code"],
            ":broker_code"    => $data["broker_code"]
        ]);
    }

    /* Lấy toàn bộ lịch tư vấn */
    public function getAll()
    {
        $sql = "
            SELECT
                c.*,
                p.name AS product_name,
                u.name AS employee_name

            FROM consult_requests c

            LEFT JOIN products p
                ON c.product_id = p.id

            LEFT JOIN users u
                ON c.employee_id = u.id

            ORDER BY c.id DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /* Cập nhật trạng thái */
    public function updateStatus($id, $status)
    {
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

    /* Kiểm tra số lịch cùng khung giờ */
    public function countApprovedByTime($date, $time)
    {
        $sql = "
            SELECT COUNT(*) AS total
            FROM consult_requests
            WHERE booking_date = ?
            AND booking_time = ?
            AND status IN ('assigned','consulting')
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([
            $date,
            $time
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC)["total"];
    }

    /* Kiểm tra số lịch cùng sản phẩm trong cùng khung giờ */
    public function countApprovedByTimeAndProduct($date, $time, $productId)
    {
        $sql = "
            SELECT COUNT(*) AS total
            FROM consult_requests
            WHERE booking_date = ?
            AND booking_time = ?
            AND product_id = ?
            AND status IN ('assigned','consulting')
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([
            $date,
            $time,
            $productId
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC)["total"];
    }

    /* Lấy thông tin lịch theo ID */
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

/* Kiểm tra khách đã đặt lịch cùng khung giờ chưa */
public function checkDuplicateBooking($phone, $date, $time)
{
    $sql = "
        SELECT id, status
        FROM consult_requests
        WHERE phone = ?
        AND booking_date = ?
        AND booking_time = ?
        AND status IN
        (
            'waiting',
            'assigned'
        )
        LIMIT 1
    ";

    $stmt = $this->conn->prepare($sql);
    $stmt->execute([
        $phone,
        $date,
        $time
    ]);

    return $stmt->fetch(PDO::FETCH_ASSOC);
}

    /* Hủy lịch tư vấn khi khách hàng trùng lịch*/
    public function cancelBooking($id)
    {
        $sql = "
            UPDATE consult_requests
            SET status = 'cancelled'
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([$id]);
    }

    /* Phân công nhân viên */
    public function assignEmployee($id, $employee_id)
    {
        // Lấy trạng thái hiện tại
        $sql = "SELECT status
                FROM consult_requests
                WHERE id = ?";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id]);

        $booking = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$booking) {
            return false;
        }

        // Không cho phân công nếu đã hủy hoặc hoàn thành
        if (
            $booking["status"] == "cancelled" ||
            $booking["status"] == "completed"
        ) {
            return false;
        }

        // Cập nhật nhân viên
        $sql = "
            UPDATE consult_requests
            SET employee_id = ?,
                status = 'assigned'
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $employee_id,
            $id
        ]);
    }
}