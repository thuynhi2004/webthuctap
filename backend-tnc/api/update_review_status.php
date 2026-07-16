<?php

require_once "../config/Database.php";
require_once "../models/ReviewCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$review = new ReviewCls($conn);

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$result = $review->updateStatus(
    $data["id"],
    $data["status"]
);

echo json_encode([
    "success" => $result
]);