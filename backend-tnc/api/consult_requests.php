<?php

require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    $result = $consult->create($data);

    echo json_encode([
        "success" => $result
    ]);
}