<?php
/*đặt lịch trang profile khách hàng*/

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require_once "../config/Database.php";

$database = new Database();
$db = $database->connect();

$email = $_GET["email"] ?? "";

if (!$email) {
    echo json_encode([]);
    exit;
}

$sql = "
SELECT
    cr.id,
    p.name AS product_name,
    cr.booking_date,
    cr.booking_time,
    cr.status
FROM consult_requests cr
JOIN products p
ON cr.product_id = p.id
WHERE cr.company_email = ?
ORDER BY cr.booking_date DESC, cr.booking_time DESC
";

$stmt = $db->prepare($sql);
$stmt->execute([$email]);

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));