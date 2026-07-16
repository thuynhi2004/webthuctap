<?php
// chỉnh sửa sản phẩm - admin dashboard

require_once "../config/Database.php";
require_once "../models/ProductCls.php";
require_once "config_api.php";

$db = new Database();
$conn = $db->connect();

$product = new ProductCls($conn);

$id = $_POST["id"];
$name = $_POST["name"];
$category_id = $_POST["category_id"];
$short_description = $_POST["short_description"];

// giữ ảnh cũ
$image = $_POST["old_image"];

// nếu chọn ảnh mới
if (
    isset($_FILES["image"]) &&
    $_FILES["image"]["error"] == 0
) {

    // đường dẫn tới frontend/assets/images
    $uploadDir = "../../frontend-tnc/assets/images/";

    $ext = strtolower(
        pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION)
    );

    $fileName = uniqid() . "." . $ext;

    move_uploaded_file(
        $_FILES["image"]["tmp_name"],
        $uploadDir . $fileName
    );

    // chỉ lưu tên ảnh vào database
    $image = $fileName;
}

$result = $product->updateProduct(
    $id,
    $name,
    $category_id,
    $short_description,
    $image
);

echo json_encode([
    "success" => $result
]);