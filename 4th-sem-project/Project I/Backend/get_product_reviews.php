<?php
include 'connection.php';

header('Content-Type: application/json');

$product_id = isset($_GET['product_id']) ? (int)$_GET['product_id'] : 0;
$page = isset($_GET['page']) ? max(1, (int)$_GET['page']) : 1;
$limit = isset($_GET['limit']) ? max(1, min(50, (int)$_GET['limit'])) : 5;
$offset = ($page - 1) * $limit;

if ($product_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid product ID.']);
    exit;
}

// 1. Get product's farmer_id
$prodSql = "SELECT farmer_id FROM products WHERE product_id = ? LIMIT 1";
$prodStmt = mysqli_prepare($conn, $prodSql);
mysqli_stmt_bind_param($prodStmt, "i", $product_id);
mysqli_stmt_execute($prodStmt);
$prodRes = mysqli_stmt_get_result($prodStmt);
$prodRow = mysqli_fetch_assoc($prodRes);
mysqli_stmt_close($prodStmt);

if (!$prodRow) {
    echo json_encode(['success' => false, 'message' => 'Product not found.']);
    exit;
}

$farmer_id = (int)$prodRow['farmer_id'];

// 2. Product rating summary & star breakdown
$summarySql = "SELECT
                 COUNT(*) AS total_reviews,
                 COALESCE(ROUND(AVG(product_rating), 1), 0) AS avg_rating,
                 SUM(CASE WHEN product_rating = 5 THEN 1 ELSE 0 END) AS star_5,
                 SUM(CASE WHEN product_rating = 4 THEN 1 ELSE 0 END) AS star_4,
                 SUM(CASE WHEN product_rating = 3 THEN 1 ELSE 0 END) AS star_3,
                 SUM(CASE WHEN product_rating = 2 THEN 1 ELSE 0 END) AS star_2,
                 SUM(CASE WHEN product_rating = 1 THEN 1 ELSE 0 END) AS star_1
               FROM reviews
               WHERE product_id = ?";
$summaryStmt = mysqli_prepare($conn, $summarySql);
mysqli_stmt_bind_param($summaryStmt, "i", $product_id);
mysqli_stmt_execute($summaryStmt);
$summaryRow = mysqli_fetch_assoc(mysqli_stmt_get_result($summaryStmt));
mysqli_stmt_close($summaryStmt);

$total_reviews = (int)($summaryRow['total_reviews'] ?? 0);
$avg_product_rating = (float)($summaryRow['avg_rating'] ?? 0);
$breakdown = [
    '5' => (int)($summaryRow['star_5'] ?? 0),
    '4' => (int)($summaryRow['star_4'] ?? 0),
    '3' => (int)($summaryRow['star_3'] ?? 0),
    '2' => (int)($summaryRow['star_2'] ?? 0),
    '1' => (int)($summaryRow['star_1'] ?? 0),
];

// 3. Farmer's average seller_rating across all their reviews
$sellerSql = "SELECT
                COUNT(*) AS seller_review_count,
                COALESCE(ROUND(AVG(seller_rating), 1), 0) AS avg_seller_rating
              FROM reviews
              WHERE farmer_id = ?";
$sellerStmt = mysqli_prepare($conn, $sellerSql);
mysqli_stmt_bind_param($sellerStmt, "i", $farmer_id);
mysqli_stmt_execute($sellerStmt);
$sellerRow = mysqli_fetch_assoc(mysqli_stmt_get_result($sellerStmt));
mysqli_stmt_close($sellerStmt);

$avg_seller_rating = (float)($sellerRow['avg_seller_rating'] ?? 0);
$seller_review_count = (int)($sellerRow['seller_review_count'] ?? 0);

// 4. Paginated reviews joined with customer_registration
$reviewsSql = "SELECT r.review_id, r.product_rating, r.product_review, r.seller_rating, r.created_at,
                      CONCAT(c.firstName, ' ', c.lastName) AS buyer_name
               FROM reviews r
               INNER JOIN customer_registration c ON r.customer_id = c.id
               WHERE r.product_id = ?
               ORDER BY r.created_at DESC
               LIMIT ? OFFSET ?";
$reviewsStmt = mysqli_prepare($conn, $reviewsSql);
mysqli_stmt_bind_param($reviewsStmt, "iii", $product_id, $limit, $offset);
mysqli_stmt_execute($reviewsStmt);
$reviewsRes = mysqli_stmt_get_result($reviewsStmt);

$reviews = [];
while ($row = mysqli_fetch_assoc($reviewsRes)) {
    $reviews[] = $row;
}
mysqli_stmt_close($reviewsStmt);

$total_pages = $total_reviews > 0 ? (int)ceil($total_reviews / $limit) : 1;

echo json_encode([
    'success' => true,
    'avg_product_rating' => $avg_product_rating,
    'total_reviews' => $total_reviews,
    'breakdown' => $breakdown,
    'avg_seller_rating' => $avg_seller_rating,
    'seller_review_count' => $seller_review_count,
    'reviews' => $reviews,
    'pagination' => [
        'page' => $page,
        'limit' => $limit,
        'total' => $total_reviews,
        'total_pages' => $total_pages
    ]
]);

mysqli_close($conn);
?>
