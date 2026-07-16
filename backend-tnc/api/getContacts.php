<?php
require_once "../config/Database.php";
require_once "../models/ContactCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$contact = new ContactCls($conn);

echo json_encode(
    $contact->getAll()
);