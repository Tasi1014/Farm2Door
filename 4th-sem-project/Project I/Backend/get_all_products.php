<?php
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params(0, '/');
    session_start();
}
include 'connection.php';
require_once __DIR__ . '/log_interaction.php';

header('Content-Type: application/json');

// Check for specific Product ID (for Details Page)
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;
// Pagination parameters
$limitParam = isset($_GET['limit']) ? (int)$_GET['limit'] : 8;
$pageParam = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$offsetParam = ($pageParam - 1) * $limitParam;

// Join with farmer_registration to get the farmer's name 
$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$category = isset($_GET['category']) ? trim($_GET['category']) : '';

// Base query for counting (only active farmers)
$countSql = "SELECT COUNT(*) as total FROM products p JOIN farmer_registration f ON p.farmer_id = f.farmer_id WHERE f.status = 'active' AND p.is_deleted = 0";
if (!empty($search) || !empty($category)) {
    if (!empty($search)) $countSql .= " AND p.name LIKE '%" . mysqli_real_escape_string($conn, $search) . "%'";
    if (!empty($category)) $countSql .= " AND p.category = '" . mysqli_real_escape_string($conn, $category) . "'";
}
$countRes = mysqli_query($conn, $countSql);
$total = mysqli_fetch_assoc($countRes)['total'];

// Base query for fetching (only active farmers)
$sql = "SELECT p.*, f.firstName, f.lastName 
        FROM products p 
        INNER JOIN farmer_registration f ON p.farmer_id = f.farmer_id 
        WHERE f.status = 'active' AND p.is_deleted = 0";

// Build WHERE clause
$where_clauses = [];
if ($id > 0) {
    $where_clauses[] = "p.product_id = " . intval($id);
}
if (!empty($search)) {
    // Escape search term for security
    $escaped_search = mysqli_real_escape_string($conn, $search);
    $where_clauses[] = "p.name LIKE '%$escaped_search%'";
}
if (!empty($category)) {
    $escaped_cat = mysqli_real_escape_string($conn, $category);
    $where_clauses[] = "p.category = '$escaped_cat'";
}

if (!empty($where_clauses)) {
    $sql .= " AND " . implode(" AND ", $where_clauses);
}

// Order and Limit
$sql .= " ORDER BY p.created_at DESC";

if ($id == 0) {
    $sql .= " LIMIT $limitParam OFFSET $offsetParam";
}

$result = mysqli_query($conn, $sql);

$products = [];
if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $products[] = $row;
    }
    
    // If ID was requested, return just that object (or error if not found)
    if ($id > 0) {
        if (!empty($products)) {
            if (isset($_SESSION['customer_id'])) {
                logInteraction($conn, (int)$_SESSION['customer_id'], (int)$products[0]['product_id'], 'view');
            }
            echo json_encode(['success' => true, 'product' => $products[0]]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Product not found']);
        }
    } else {
        echo json_encode(['success' => true, 'products' => $products, 'total' => (int)$total]);
    }

} else {    
    echo json_encode(['success' => false, 'message' => 'Database error: ' . mysqli_error($conn)]);
}

mysqli_close($conn);
?>
