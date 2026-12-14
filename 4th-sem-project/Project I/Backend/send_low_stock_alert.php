<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/PHPMailer/src/Exception.php';
require_once __DIR__ . '/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/src/SMTP.php';

function checkAndSendLowStockAlert($conn, $product_id) {
    $sql = "SELECT p.name, p.stock_quantity, p.threshold, f.firstName, f.lastName, f.Email
            FROM products p
            INNER JOIN farmer_registration f ON p.farmer_id = f.farmer_id
            WHERE p.product_id = ? LIMIT 1";
    $stmt = mysqli_prepare($conn, $sql);
    if (!$stmt) {
        return false;
    }

    mysqli_stmt_bind_param($stmt, "i", $product_id);
    mysqli_stmt_execute($stmt);
    $row = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
    mysqli_stmt_close($stmt);

    if (!$row) {
        return false;
    }

    $stock = (int)$row['stock_quantity'];
    $threshold = (int)($row['threshold'] ?? 5);

    if ($stock >= $threshold) {
        return false;
    }

    $farmerName = $row['firstName'] . ' ' . $row['lastName'];
    $productName = $row['name'];

    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = env('SMTP_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth   = true;
        $mail->Username   = env('SMTP_USER');
        $mail->Password   = env('SMTP_PASS');
        $mail->SMTPSecure = 'tls';
        $mail->Port       = (int)env('SMTP_PORT', 587);

        $mail->setFrom(env('SMTP_FROM_EMAIL'), 'Farm2Door');
        $mail->addAddress($row['Email'], $farmerName);

        $mail->isHTML(true);
        $mail->Subject = 'Low Stock Alert: ' . $productName . ' | Farm2Door';

        $mail->Body = '
        <div style="font-family:Arial,sans-serif;background:#f4f6f8;padding:20px;">
          <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid #e0e0e0;">
            <div style="background:#d32f2f;color:#ffffff;padding:20px;text-align:center;">
              <h1 style="margin:0;font-size:22px;">⚠️ Low Stock Alert</h1>
              <p style="margin:5px 0 0;">Inventory requires your attention</p>
            </div>
            <div style="padding:20px;color:#333;line-height:1.6;">
              <p>Hi <strong>' . htmlspecialchars($farmerName) . '</strong>,</p>
              <p>Your product <strong>' . htmlspecialchars($productName) . '</strong> has dropped below your low-stock threshold.</p>
              <div style="background:#fdf2f2;padding:15px;border-radius:4px;margin:20px 0;border-left:4px solid #d32f2f;">
                <p style="margin:4px 0;"><strong>Current Stock:</strong> ' . $stock . ' kg</p>
                <p style="margin:4px 0;"><strong>Alert Threshold:</strong> ' . $threshold . ' kg</p>
              </div>
              <p>Please restock this item from your Farmer Dashboard to avoid missing customer orders.</p>
            </div>
            <div style="background:#f9f9f9;padding:15px;text-align:center;font-size:12px;color:#666;">
              © ' . date("Y") . ' Farm2Door. Empowering Local Farmers.
            </div>
          </div>
        </div>';

        $mail->send();
        return true;
    } catch (Exception $e) {
        error_log("Low Stock Alert Email Error: " . $e->getMessage());
        return false;
    }
}
?>
