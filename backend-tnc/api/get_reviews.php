<?php

require_once "../config/Database.php";
require_once "../models/ReviewCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$review = new ReviewCls($conn);

$productId = $_GET['product_id'];

echo json_encode(
    $review->getByProduct($productId)
);