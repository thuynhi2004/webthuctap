<?php
/*lấy dữ liệu biểu đồ thống kê*/

require_once "../config/Database.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

/* Thống kê theo tháng */
$sql = "
SELECT
DATE_FORMAT(booking_date,'%m/%Y') AS month,
COUNT(*) AS total
FROM consult_requests
GROUP BY YEAR(booking_date), MONTH(booking_date)
ORDER BY YEAR(booking_date), MONTH(booking_date)
";

$stmt = $conn->query($sql);
$month = $stmt->fetchAll(PDO::FETCH_ASSOC);


/* Thống kê theo sản phẩm */
$sql = "
SELECT
p.name,
COUNT(*) AS total
FROM consult_requests c
JOIN products p ON c.product_id = p.id
GROUP BY p.id, p.name
HAVING total > 0
ORDER BY total DESC
";

$stmt = $conn->query($sql);
$product = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    "month" => $month,
    "product" => $product
]);