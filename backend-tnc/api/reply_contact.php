<?php

include "../config/Database.php";
include "../models/ContactCls.php";

$data = json_decode(file_get_contents("php://input"));

$database = new Database();
$conn = $database->connect();

$contact = new ContactCls($conn);

$success = $contact->reply(
    $data->id,
    $data->reply
);

echo json_encode([
    "success" => $success
]);