<?php
/* tạo API cho FE gọi, FE dùng */
require_once "../config/Database.php";
require_once "../models/ProductPackageCls.php";
require_once "config_api.php";

$db = new Database();

$conn = $db->connect();

$productPackage = new ProductPackageCls($conn);

$productId = $_GET["product_id"] ?? 0;

$data = $productPackage->getByProductId($productId);

echo json_encode($data);

