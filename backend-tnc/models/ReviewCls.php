<?php

class ReviewCls {

    private $conn;
    private $table = "reviews";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create($data) {

        $sql = "
            INSERT INTO {$this->table}
            (
                user_id,
                product_id,
                rating,
                content
            )
            VALUES
            (
                :user_id,
                :product_id,
                :rating,
                :content
            )
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            ':user_id' => $data['user_id'],
            ':product_id' => $data['product_id'],
            ':rating' => $data['rating'],
            ':content' => $data['content']
        ]);
    }

    /* Khách hàng xem đánh giá */
    public function getByProduct($productId) {

        $sql = "
            SELECT
                r.*,
                u.name AS user_name
            FROM reviews r
            INNER JOIN users u
                ON r.user_id = u.id
            WHERE r.product_id = ?
            AND r.status = 'approved'
            ORDER BY r.id DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$productId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /* Admin xem tất cả đánh giá */
    public function getAll() {

        $sql = "
            SELECT
                r.*,
                u.name AS user_name,
                p.name AS product_name
            FROM reviews r
            LEFT JOIN users u
                ON r.user_id = u.id
            LEFT JOIN products p
                ON r.product_id = p.id
            ORDER BY r.id DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /* Duyệt hoặc ẩn */
    public function updateStatus($id, $status) {

        $sql = "
            UPDATE reviews
            SET status = ?
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $status,
            $id
        ]);
    }

    /* Xóa đánh giá */
    public function delete($id) {

        $sql = "
            DELETE FROM reviews
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([$id]);
    }

    public function getByUser($user_id)
    {
        $sql = "
            SELECT
                r.*,
                p.name AS product_name
            FROM reviews r
            JOIN products p
                ON r.product_id = p.id
            WHERE r.user_id = ?
            ORDER BY r.created_at DESC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$user_id]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

}