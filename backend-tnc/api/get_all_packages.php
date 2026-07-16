<?php
require_once "../config/Database.php";
require_once "../models/ProductPackageCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$productPackage = new ProductPackageCls($conn);

$data = $productPackage->getAllWithProduct();

echo json_encode($data);