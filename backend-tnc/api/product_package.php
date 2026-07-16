<?php
/* admin dùng */

require_once "../config/Database.php";
require_once "../models/ProductPackageCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$productPackage = new ProductPackageCls($conn);

$id = $_GET["id"] ?? 0;

$data = $productPackage->getPackageById($id);

echo json_encode($data);