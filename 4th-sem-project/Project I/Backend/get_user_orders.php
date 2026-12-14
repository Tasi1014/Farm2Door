<?php
session_start();
include 'connection.php';

header('Content-Type: application/json');

if (!isset($_SESSION['customer_id'])) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$customer_id = $_SESSION['customer_id'];

// Fetch orders with payment status
$sql = "SELECT o.*, p.payment_method, COALESCE(p.payment_status, 'Pending') AS p_status, p.transaction_id, p.amount_paid
        FROM orders o
        LEFT JOIN payments p ON o.order_id = p.order_id
        WHERE o.customer_id = ?
        ORDER BY o.order_date DESC";

$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "i", $customer_id);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$orders = [];
while ($row = mysqli_fetch_assoc($result)) {
    // Count items in this order
    $cntSql = "SELECT COUNT(*) AS item_count FROM order_items WHERE order_id = ?";
    $cntStmt = mysqli_prepare($conn, $cntSql);
    mysqli_stmt_bind_param($cntStmt, "i", $row['order_id']);
    mysqli_stmt_execute($cntStmt);
    $cntRow = mysqli_fetch_assoc(mysqli_stmt_get_result($cntStmt));
    mysqli_stmt_close($cntStmt);

    $row['item_count'] = (int)($cntRow['item_count'] ?? 0);
    $row['single_item'] = null;

    if ($row['item_count'] === 1 && $row['order_status'] === 'Fulfilled') {
        $singleSql = "SELECT oi.item_id, oi.product_name, oi.image,
                             CONCAT(f.firstName, ' ', f.lastName) AS farmer_name,
                             r.review_id, r.product_rating
                      FROM order_items oi
                      LEFT JOIN farmer_registration f ON oi.farmer_id = f.farmer_id
                      LEFT JOIN reviews r ON oi.item_id = r.item_id
                      WHERE oi.order_id = ? LIMIT 1";
        $singleStmt = mysqli_prepare($conn, $singleSql);
        mysqli_stmt_bind_param($singleStmt, "i", $row['order_id']);
        mysqli_stmt_execute($singleStmt);
        $row['single_item'] = mysqli_fetch_assoc(mysqli_stmt_get_result($singleStmt));
        mysqli_stmt_close($singleStmt);
    }

    $orders[] = $row;
}

echo json_encode(['success' => true, 'orders' => $orders]);
mysqli_close($conn);
?>
