<?php
/* tạo API cho FE gọi */
require_once "../config/Database.php";

require_once "../models/ProductCls.php";

require_once "config_api.php";


$db = new Database();

$conn = $db->connect();

$product = new ProductCls($conn);

if (isset($_GET["id"])) {

    $data = $product->getProductById(
        $_GET["id"]
    );

} else {

    $data = $product->getAllProducts();
}

echo json_encode($data);