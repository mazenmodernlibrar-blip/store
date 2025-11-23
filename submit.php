<?php
header('Content-Type: text/html; charset=utf-8');
$uploadsDir = __DIR__ . '/uploads/';
$productsFile = __DIR__ . '/products.json';

if($_SERVER['REQUEST_METHOD'] !== 'POST'){ die('Wrong method'); }

$name = trim($_POST['name'] ?? '');
$price = floatval($_POST['price'] ?? 0);
$city = trim($_POST['city'] ?? '');
$description = trim($_POST['description'] ?? '');
$contact = trim($_POST['contact'] ?? '');

$imagePath = '';
if(isset($_FILES['product_image']) && $_FILES['product_image']['error'] === UPLOAD_ERR_OK){
  $tmp = $_FILES['product_image']['tmp_name'];
  $orig = basename($_FILES['product_image']['name']);
  $ext = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
  $newName = uniqid('prod_') . '.' . $ext;
  if(!is_dir($uploadsDir)) mkdir($uploadsDir,0755,true);
  $dest = $uploadsDir . $newName;
  if(move_uploaded_file($tmp,$dest)){
    $imagePath = 'uploads/' . $newName;
  }
}

$products = [];
if(file_exists($productsFile)){
  $products = json_decode(file_get_contents($productsFile), true) ?: [];
}

$new = [
  'id' => uniqid(),
  'name' => $name,
  'price' => $price,
  'city' => $city,
  'description' => $description,
  'contact' => $contact,
  'image' => $imagePath,
  'created_at' => date('c')
];

$products[] = $new;
file_put_contents($productsFile, json_encode($products, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

header('Location: submit.html?success=1');
exit;
?>