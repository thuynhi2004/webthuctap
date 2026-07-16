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
            SELECT 
                p.*,
                c.name AS category_name
            FROM products p
            LEFT JOIN categories c 
                ON p.category_id = c.id
            ORDER BY p.id ASC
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

    public function getProductEdit($id)
    {
        $sql = "
            SELECT *
            FROM products
            WHERE id = ?
        ";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function updateProduct(
        $id,
        $name,
        $category_id,
        $short_description,
        $image
    )
    {
        $sql = "
            UPDATE products
            SET
                name=?,
                category_id=?,
                short_description=?,
                image=?
            WHERE id=?
        ";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            $name,
            $category_id,
            $short_description,
            $image,
            $id
        ]);
    }

}