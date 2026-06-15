<?php

class ProductPackageCls {

    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getByProductId($productId) {

        $sql = "
            SELECT *
            FROM product_packages
            WHERE product_id = ?
            ORDER BY id ASC
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$productId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}