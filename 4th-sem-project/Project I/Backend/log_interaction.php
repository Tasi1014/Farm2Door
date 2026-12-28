<?php

/**
 * Logs an implicit customer-product interaction into `user_interactions`.
 *
 * Weights are mapped strictly server-side:
 *   - view        => 1.00 (rate-limited: max 5 per minute per customer/product/event)
 *   - add_to_cart => 3.00 (rate-limited: max 5 per minute per customer/product/event)
 *   - purchase    => 5.00 (never rate-limited)
 *
 * Never throws: any database/runtime error is logged via error_log() and returns false.
 */
function logInteraction(mysqli $conn, int $customerId, int $productId, string $eventType): bool
{
    if ($customerId <= 0 || $productId <= 0) {
        return false;
    }

    $weight = match ($eventType) {
        'view' => 1.00,
        'add_to_cart' => 3.00,
        'purchase' => 5.00,
        default => null,
    };

    if ($weight === null) {
        return false;
    }

    try {
        // Rate limit 'view' and 'add_to_cart' to max 5 rows per 1 minute
        // per (customer_id, product_id, event_type). 'purchase' is never rate-limited.
        if ($eventType === 'view' || $eventType === 'add_to_cart') {
            $countSql = "SELECT COUNT(*) AS cnt
                         FROM user_interactions
                         WHERE customer_id = ?
                           AND product_id = ?
                           AND event_type = ?
                           AND created_at >= NOW() - INTERVAL 1 MINUTE";
            $countStmt = mysqli_prepare($conn, $countSql);
            if (!$countStmt) {
                error_log('logInteraction prepare count failed: ' . mysqli_error($conn));
                return false;
            }

            mysqli_stmt_bind_param($countStmt, 'iis', $customerId, $productId, $eventType);
            mysqli_stmt_execute($countStmt);
            $countRes = mysqli_stmt_get_result($countStmt);
            $countRow = $countRes ? mysqli_fetch_assoc($countRes) : null;
            mysqli_stmt_close($countStmt);

            if ((int)($countRow['cnt'] ?? 0) >= 5) {
                return false;
            }
        }

        $insertSql = "INSERT INTO user_interactions (customer_id, product_id, event_type, weight)
                      VALUES (?, ?, ?, ?)";
        $insertStmt = mysqli_prepare($conn, $insertSql);
        if (!$insertStmt) {
            error_log('logInteraction prepare insert failed: ' . mysqli_error($conn));
            return false;
        }

        mysqli_stmt_bind_param($insertStmt, 'iisd', $customerId, $productId, $eventType, $weight);
        $ok = mysqli_stmt_execute($insertStmt);
        mysqli_stmt_close($insertStmt);

        return $ok;
    } catch (Throwable $e) {
        error_log('logInteraction error: ' . $e->getMessage());
        return false;
    }
}
