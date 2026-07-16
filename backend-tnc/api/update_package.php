<?php
require_once "../config/Database.php";
require_once "../models/ProductPackageCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$productPackage = new ProductPackageCls($conn);

$data = json_decode(file_get_contents("php://input"), true);

$result = $productPackage->updatePackage(
    $data["id"],
    $data["package_name"],
    $data["duration_time"],
    $data["total_price"]
);

echo json_encode([
    "success" => $result
]);