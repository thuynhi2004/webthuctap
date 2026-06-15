<?php
/* chứa các câu lệnh SQL */
class ProductCls {

    private $conn;

    private $table = "products";

    public function __construct($db) {

        $this->conn = $db;
    }

    public function getAllProducts() {

        $sql = "
            SELECT *
            FROM products
            ORDER BY id ASC
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getProductById($id)
    {
        $sql = "
            SELECT
                p.*,
                pd.slogan,
                pd.overview,
                pd.feature_content,
                pd.guide_content
            FROM products p
            LEFT JOIN product_details pd
                ON p.id = pd.product_id
            WHERE p.id = ?
        ";

        $stmt = $this->conn->prepare($sql);

        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}