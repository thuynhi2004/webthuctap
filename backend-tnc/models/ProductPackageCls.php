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

    /*admin dashboard*/
    public function getAllWithProduct() {

        $sql = "
            SELECT 
                pp.id,
                pp.package_name,
                pp.duration_time,
                pp.total_price,
                p.name AS product_name
            FROM product_packages pp
            JOIN products p ON pp.product_id = p.id
            ORDER BY pp.id ASC
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getPackageById($id)
    {
        $sql = "
            SELECT
                pp.*,
                p.name AS product_name
            FROM product_packages pp
            JOIN products p
                ON pp.product_id = p.id
            WHERE pp.id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function updatePackage(
        $id,
        $package_name,
        $duration_time,
        $total_price
    )
    {
        $sql = "
            UPDATE product_packages
            SET
                package_name = ?,
                duration_time = ?,
                total_price = ?
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $package_name,
            $duration_time,
            $total_price,
            $id
        ]);
    }

}