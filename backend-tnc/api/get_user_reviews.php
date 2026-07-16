<?php

require_once "../config/Database.php";
require_once "../models/ReviewCls.php";

$db = new Database();
$conn = $db->connect();

$review = new ReviewCls($conn);

$user_id = $_GET["user_id"];

echo json_encode(
    $review->getByUser($user_id)
);