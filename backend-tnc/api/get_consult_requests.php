<?php
/*Admin xem danh sách đặt lịch*/
require_once "../config/Database.php";
require_once "../models/ConsultRequestCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$consult = new ConsultRequestCls($conn);

echo json_encode(
    $consult->getAll()
);