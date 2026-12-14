<?php
session_set_cookie_params(0, '/');
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
include 'connection.php';

header('Content-Type: application/json');

if (!isset($_SESSION['customer_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized. Please login first.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

$customer_id = (int)$_SESSION['customer_id'];
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}

$item_id = isset($input['item_id']) ? (int)$input['item_id'] : 0;
$product_rating = isset($input['product_rating']) ? (int)$input['product_rating'] : 0;
$seller_rating = isset($input['seller_rating']) ? (int)$input['seller_rating'] : 0;
$product_review = isset($input['product_review']) ? trim($input['product_review']) : null;
if ($product_review === '') {
    $product_review = null;
}

if ($item_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid order item ID.']);
    exit;
}

if ($product_rating < 1 || $product_rating > 5) {
    echo json_encode(['success' => false, 'message' => 'Product rating must be between 1 and 5.']);
    exit;
}

if ($seller_rating < 1 || $seller_rating > 5) {
    echo json_encode(['success' => false, 'message' => 'Seller rating must be between 1 and 5.']);
    exit;
}

// Verify item belongs to logged-in customer and order is Fulfilled
$verifySql = "SELECT oi.item_id, oi.order_id, oi.product_id, oi.farmer_id, o.customer_id, o.order_status
              FROM order_items oi
              INNER JOIN orders o ON oi.order_id = o.order_id
              WHERE oi.item_id = ?
              LIMIT 1";
$verifyStmt = mysqli_prepare($conn, $verifySql);
mysqli_stmt_bind_param($verifyStmt, "i", $item_id);
mysqli_stmt_execute($verifyStmt);
$verifyRes = mysqli_stmt_get_result($verifyStmt);
$itemRow = mysqli_fetch_assoc($verifyRes);
mysqli_stmt_close($verifyStmt);

if (!$itemRow || (int)$itemRow['customer_id'] !== $customer_id) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized: Order item not found for your account.']);
    exit;
}

if ($itemRow['order_status'] !== 'Fulfilled') {
    echo json_encode(['success' => false, 'message' => 'Only fulfilled orders can be reviewed.']);
    exit;
}

// Block duplicate reviews on item_id
$dupSql = "SELECT review_id FROM reviews WHERE item_id = ? LIMIT 1";
$dupStmt = mysqli_prepare($conn, $dupSql);
mysqli_stmt_bind_param($dupStmt, "i", $item_id);
mysqli_stmt_execute($dupStmt);
$dupRes = mysqli_stmt_get_result($dupStmt);
if (mysqli_fetch_assoc($dupRes)) {
    mysqli_stmt_close($dupStmt);
    echo json_encode(['success' => false, 'message' => 'You have already reviewed this item.']);
    exit;
}
mysqli_stmt_close($dupStmt);

// Insert review
$order_id = (int)$itemRow['order_id'];
$product_id = (int)$itemRow['product_id'];
$farmer_id = (int)$itemRow['farmer_id'];

$insertSql = "INSERT INTO reviews (item_id, order_id, customer_id, product_id, farmer_id, product_rating, product_review, seller_rating)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
$insertStmt = mysqli_prepare($conn, $insertSql);
mysqli_stmt_bind_param(
    $insertStmt,
    "iiiiiisi",
    $item_id,
    $order_id,
    $customer_id,
    $product_id,
    $farmer_id,
    $product_rating,
    $product_review,
    $seller_rating
);

if (mysqli_stmt_execute($insertStmt)) {
    $review_id = mysqli_insert_id($conn);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for your review!',
        'review_id' => $review_id,
        'product_rating' => $product_rating,
        'seller_rating' => $seller_rating
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to save review: ' . mysqli_error($conn)]);
}

mysqli_stmt_close($insertStmt);
mysqli_close($conn);
?>
