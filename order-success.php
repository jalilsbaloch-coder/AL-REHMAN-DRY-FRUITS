<?php
/**
 * AL REHMAN DRY FRUITS
 * Order Confirmation & Receipt (order-success.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

$order_id = isset($_GET['id']) && is_numeric($_GET['id']) ? (int)$_GET['id'] : 0;
$order = null;
$order_items = [];

if ($order_id > 0) {
    // 1. Fetch order details
    $stmt = $pdo->prepare("SELECT * FROM orders WHERE id = :id LIMIT 1");
    $stmt->execute([':id' => $order_id]);
    $order = $stmt->fetch();

    // 2. Fetch order line items
    if ($order) {
        $stmt_items = $pdo->prepare("
            SELECT oi.*, p.name AS product_name, p.image, c.name AS category_name
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            JOIN categories c ON p.category_id = c.id
            WHERE oi.order_id = :order_id
        ");
        $stmt_items->execute([':order_id' => $order_id]);
        $order_items = $stmt_items->fetchAll();
    }
}

$page_title = $order ? "Order #{$order['id']} Confirmed" : 'Order Confirmation';
include __DIR__ . '/includes/header.php';
?>

<div class="container my-5">
    <?php if (!$order): ?>
        <div class="card p-5 text-center border-0 shadow-sm bg-white rounded-4 my-4">
            <div class="py-4">
                <i class="fa-solid fa-circle-question fa-4x text-muted mb-3"></i>
                <h3 class="font-heading display-6 mb-2">Order Information Not Found</h3>
                <p class="text-muted max-w-500 mx-auto mb-4">
                    We could not locate the requested order receipt. If you just completed an order, please check your confirmation email.
                </p>
                <a href="products.php" class="btn btn-brand-primary btn-lg px-4">
                    <i class="fa-solid fa-store me-2"></i> Return to Shop
                </a>
            </div>
        </div>
    <?php else: ?>
        <div class="max-w-800 mx-auto">
            <!-- Success Banner -->
            <div class="card border-0 shadow-sm bg-white rounded-4 overflow-hidden mb-4 text-center p-4 p-md-5">
                <div class="success-icon-badge mx-auto mb-3 text-success">
                    <i class="fa-solid fa-circle-check fa-4x"></i>
                </div>
                <span class="badge bg-gold text-dark text-uppercase px-3 py-1 mb-2 align-self-center">Order Successfully Placed</span>
                <h2 class="display-6 font-heading text-brand-primary fw-bold mb-2">Thank You, <?= e($order['customer_name']) ?>!</h2>
                <p class="text-muted mb-4">
                    Your order has been recorded in the <strong><?= SITE_NAME ?></strong> system and is now assigned for packaging and dispatch.
                </p>

                <div class="d-inline-flex align-items-center justify-content-center gap-2 p-3 bg-warm-light rounded-3 border mx-auto">
                    <span class="small text-muted">Order Reference ID:</span>
                    <strong class="font-heading text-brand-primary fs-5">#AR-<?= str_pad((string)$order['id'], 5, '0', STR_PAD_LEFT) ?></strong>
                    <span class="badge bg-warning text-dark ms-2"><?= e($order['status']) ?></span>
                </div>
            </div>

            <!-- Receipt Breakdown Card -->
            <div class="card border-0 shadow-sm bg-white rounded-4 overflow-hidden mb-4 p-4 p-md-5">
                <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4 flex-wrap gap-2">
                    <div>
                        <h4 class="font-heading text-brand-primary mb-1">Order Details</h4>
                        <small class="text-muted">Placed on <?= date('F d, Y - h:i A', strtotime($order['created_at'])) ?></small>
                    </div>
                    <button class="btn btn-outline-secondary btn-sm d-print-none" onclick="window.print();">
                        <i class="fa-solid fa-print me-1"></i> Print Receipt
                    </button>
                </div>

                <div class="row g-4 mb-4">
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-gold fw-bold small letter-spacing-1 mb-2">Delivery Address</h6>
                        <div class="text-dark small leading-relaxed">
                            <strong><?= e($order['customer_name']) ?></strong><br>
                            <?= nl2br(e($order['address'])) ?><br>
                            <?= e($order['city']) ?><br>
                            <i class="fa-solid fa-phone text-gold me-1"></i> <?= e($order['phone']) ?><br>
                            <i class="fa-solid fa-envelope text-gold me-1"></i> <?= e($order['email']) ?>
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-gold fw-bold small letter-spacing-1 mb-2">Order Information</h6>
                        <div class="text-dark small leading-relaxed">
                            <strong>Payment Term:</strong> Cash on Delivery / Direct Settlement<br>
                            <strong>Status:</strong> <span class="badge bg-warning text-dark"><?= e($order['status']) ?></span><br>
                            <?php if (!empty($order['notes'])): ?>
                                <strong class="d-block mt-2">Special Instructions:</strong>
                                <span class="text-muted"><?= nl2br(e($order['notes'])) ?></span>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>

                <!-- Ordered Items Table -->
                <h6 class="text-uppercase text-gold fw-bold small letter-spacing-1 mb-3">Items in This Order</h6>
                <div class="table-responsive mb-4">
                    <table class="table align-middle border mb-0">
                        <thead class="table-light small">
                            <tr>
                                <th>Product</th>
                                <th class="text-center">Unit Price</th>
                                <th class="text-center">Qty</th>
                                <th class="text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($order_items as $item): ?>
                                <tr>
                                    <td>
                                        <div class="d-flex align-items-center gap-2">
                                            <img src="<?= e(get_product_image_src($item['image'], $item['product_name'])) ?>" 
                                                 alt="<?= e($item['product_name']) ?>" 
                                                 class="rounded border" 
                                                 style="width: 40px; height: 40px; object-fit: cover;">
                                            <div>
                                                <span class="fw-semibold text-dark font-heading"><?= e($item['product_name']) ?></span>
                                                <small class="text-muted d-block"><?= e($item['category_name']) ?></small>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="text-center small"><?= format_currency($item['price']) ?></td>
                                    <td class="text-center fw-semibold"><?= (int)$item['quantity'] ?></td>
                                    <td class="text-end fw-semibold text-brand-primary">
                                        <?= format_currency($item['quantity'] * $item['price']) ?>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                        <tfoot class="table-light">
                            <tr>
                                <th colspan="3" class="text-end font-heading fs-6">Grand Total:</th>
                                <th class="text-end font-heading fs-5 text-brand-primary fw-bold">
                                    <?= format_currency($order['total_amount']) ?>
                                </th>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-3 border-top d-print-none">
                    <a href="products.php" class="btn btn-brand-primary">
                        <i class="fa-solid fa-store me-1"></i> Continue Shopping
                    </a>
                    <a href="contact.php" class="btn btn-outline-dark">
                        <i class="fa-solid fa-headset me-1"></i> Contact Support
                    </a>
                </div>
            </div>
        </div>
    <?php endif; ?>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
