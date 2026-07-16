<?php

require_once "../config/Database.php";
require_once "../models/ContactCls.php";

$db = new Database();
$conn = $db->connect();

$contact = new ContactCls($conn);

$user_id = $_GET["user_id"];

echo json_encode(
    $contact->getByUser($user_id)
);