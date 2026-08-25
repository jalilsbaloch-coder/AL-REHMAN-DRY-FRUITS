<?php
/**
 * AL REHMAN DRY FRUITS
 * Customer Portal & Order History Page
 */

require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/config/database.php';

require_customer_login('login.php');

$pdo = get_db_connection();
$customer = get_logged_in_customer($pdo);

if (!$customer) {
    customer_logout();
    header("Location: login.php");
    exit();
}

$page_title = "My Account & Orders - AL REHMAN DRY FRUITS";
$error_message = null;
$success_message = null;

// Handle profile update
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_profile'])) {
    if (!verify_csrf_token($_POST['csrf_token'] ?? '')) {
        $error_message = "Security token mismatch. Please try again.";
    } else {
        $full_name = sanitize($_POST['full_name'] ?? '');
        $phone = sanitize($_POST['phone'] ?? '');
        $address = sanitize($_POST['address'] ?? '');
        $city = sanitize($_POST['city'] ?? 'Karachi');

        if (empty($full_name)) {
            $error_message = "Please provide your full name.";
        } else {
            $update_stmt = $pdo->prepare("
                UPDATE customers 
                SET full_name = :full_name, phone = :phone, address = :address, city = :city 
                WHERE id = :id
            ");
            $update_stmt->execute([
                ':full_name' => $full_name,
                ':phone' => $phone ?: null,
                ':address' => $address ?: null,
                ':city' => $city ?: 'Karachi',
                ':id' => $customer['id']
            ]);

            $_SESSION['customer_name'] = $full_name;
            $customer = get_logged_in_customer($pdo);
            $success_message = "Your profile and shipping details have been updated.";
        }
    }
}

// Fetch this customer's orders
$orders_stmt = $pdo->prepare("
    SELECT o.id, o.total_amount, o.status, o.created_at, o.customer_name, o.phone, o.address, o.city
    FROM orders o
    WHERE o.customer_id = :cid OR o.email = :email
    ORDER BY o.id DESC
");
$orders_stmt->execute([
    ':cid' => $customer['id'],
    ':email' => $customer['email']
]);
$my_orders = $orders_stmt->fetchAll();

// Fetch order items for each order
$order_items_by_order = [];
if (!empty($my_orders)) {
    $order_ids = array_column($my_orders, 'id');
    $placeholders = implode(',', array_fill(0, count($order_ids), '?'));
    
    $items_stmt = $pdo->prepare("
        SELECT oi.order_id, oi.quantity, oi.price, p.name as product_name, p.unit
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id IN ($placeholders)
    ");
    $items_stmt->execute($order_ids);
    $all_items = $items_stmt->fetchAll();

    foreach ($all_items as $item) {
        $order_items_by_order[$item['order_id']][] = $item;
    }
}

require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="container py-5">
    <?php render_flash_message(); ?>

    <?php if ($success_message): ?>
        <div class="alert alert-success rounded-3 small d-flex align-items-center gap-2 mb-4" role="alert">
            <i class="fa-solid fa-circle-check flex-shrink-0 text-success"></i>
            <div><?= e($success_message) ?></div>
        </div>
    <?php endif; ?>

    <?php if ($error_message): ?>
        <div class="alert alert-danger rounded-3 small d-flex align-items-center gap-2 mb-4" role="alert">
            <i class="fa-solid fa-circle-exclamation flex-shrink-0"></i>
            <div><?= e($error_message) ?></div>
        </div>
    <?php endif; ?>

    <!-- User Banner -->
    <div class="card border-0 shadow-sm rounded-4 bg-brand-dark text-white p-4 p-md-5 mb-5">
        <div class="row align-items-center g-3">
            <div class="col-auto">
                <div class="rounded-circle bg-brand-green text-dark d-flex align-items-center justify-center font-serif fw-bold" style="width: 64px; height: 64px; font-size: 24px;">
                    <?= strtoupper(substr($customer['full_name'], 0, 1)) ?>
                </div>
            </div>
            <div class="col">
                <span class="badge bg-brand-green text-dark text-uppercase fw-bold mb-1">Customer Account</span>
                <h3 class="font-serif fw-bold text-white mb-0"><?= e($customer['full_name']) ?></h3>
                <p class="text-light-muted small mb-0 mt-1">
                    <span><i class="fa-solid fa-envelope me-1"></i> <?= e($customer['email']) ?></span>
                    <?php if (!empty($customer['city'])): ?>
                        <span class="ms-3"><i class="fa-solid fa-location-dot me-1"></i> <?= e($customer['city']) ?></span>
                    <?php endif; ?>
                </p>
            </div>
            <div class="col-auto">
                <a href="logout.php" class="btn btn-outline-light btn-sm rounded-3 px-3">
                    <i class="fa-solid fa-right-from-bracket me-1"></i> Sign Out
                </a>
            </div>
        </div>
    </div>

    <!-- Main Account Grid -->
    <div class="row g-4">
        <!-- Col 1: Order History (8 cols) -->
        <div class="col-lg-8">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                <div class="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                    <h5 class="font-serif fw-bold text-brand-dark mb-0">
                        <i class="fa-solid fa-box text-brand-green me-2"></i> My Order History (<?= count($my_orders) ?>)
                    </h5>
                    <a href="products.php" class="btn btn-brand-green btn-sm fw-bold text-dark rounded-3">
                        <i class="fa-solid fa-bag-shopping me-1"></i> Shop More
                    </a>
                </div>

                <div class="card-body p-4 bg-light">
                    <?php if (empty($my_orders)): ?>
                        <div class="text-center py-5 bg-white rounded-3 p-4">
                            <div class="text-muted mb-3"><i class="fa-solid fa-box-open fs-1 text-brand-green opacity-50"></i></div>
                            <h6 class="fw-bold text-brand-dark">No orders placed yet</h6>
                            <p class="small text-muted mb-3">You have not placed any orders with this account yet.</p>
                            <a href="products.php" class="btn btn-brand-green btn-sm fw-bold text-dark px-4 py-2 rounded-3">
                                Explore Dry Fruits Catalog
                            </a>
                        </div>
                    <?php else: ?>
                        <div class="d-flex flex-column gap-3">
                            <?php foreach ($my_orders as $order): ?>
                                <div class="card border-0 shadow-xs rounded-3 p-3 bg-white">
                                    <div class="d-flex flex-wrap justify-content-between align-items-center pb-2 border-bottom mb-2 gap-2">
                                        <div>
                                            <span class="fw-bold text-brand-dark">Order #<?= e($order['id']) ?></span>
                                            <span class="text-muted small ms-2"><i class="fa-solid fa-calendar me-1"></i> <?= date('d M Y, h:i A', strtotime($order['created_at'])) ?></span>
                                        </div>
                                        <div class="d-flex align-items-center gap-2">
                                            <?php
                                            $status_class = 'bg-secondary';
                                            if ($order['status'] === 'Completed') $status_class = 'bg-success';
                                            elseif ($order['status'] === 'Confirmed') $status_class = 'bg-primary';
                                            elseif ($order['status'] === 'Processing') $status_class = 'bg-info text-dark';
                                            elseif ($order['status'] === 'Cancelled') $status_class = 'bg-danger';
                                            ?>
                                            <span class="badge <?= $status_class ?> px-2.5 py-1.5 rounded-pill small"><?= e($order['status']) ?></span>
                                            <span class="fw-bold text-brand-green"><?= format_currency($order['total_amount']) ?></span>
                                        </div>
                                    </div>

                                    <!-- Items in this order -->
                                    <div class="small text-muted mb-2">
                                        <strong>Items:</strong>
                                        <?php if (!empty($order_items_by_order[$order['id']])): ?>
                                            <ul class="list-unstyled mb-0 mt-1">
                                                <?php foreach ($order_items_by_order[$order['id']] as $it): ?>
                                                    <li class="d-flex justify-content-between py-1 border-bottom-dashed">
                                                        <span><?= e($it['product_name']) ?> (<?= e($it['unit']) ?>) × <?= (int)$it['quantity'] ?></span>
                                                        <span class="text-dark fw-semibold"><?= format_currency($it['price'] * $it['quantity']) ?></span>
                                                    </li>
                                                <?php endforeach; ?>
                                            </ul>
                                        <?php else: ?>
                                            <span>Authentic Assorted Dry Fruits Package (Cash on Delivery)</span>
                                        <?php endif; ?>
                                    </div>

                                    <div class="small text-muted bg-light p-2 rounded-2">
                                        <i class="fa-solid fa-truck text-brand-green me-1"></i> Delivery to: <?= e($order['customer_name']) ?>, <?= e($order['address']) ?>, <?= e($order['city']) ?> (<?= e($order['phone']) ?>)
                                    </div>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        </div>

        <!-- Col 2: Profile & Shipping Details (4 cols) -->
        <div class="col-lg-4">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="card-header bg-white p-4 border-bottom">
                    <h5 class="font-serif fw-bold text-brand-dark mb-0">
                        <i class="fa-solid fa-address-card text-brand-green me-2"></i> Shipping Profile
                    </h5>
                </div>

                <div class="card-body p-4 bg-white">
                    <form method="POST" action="my-account.php">
                        <?= csrf_field() ?>
                        <input type="hidden" name="update_profile" value="1">

                        <div class="mb-3">
                            <label class="form-label fw-bold small text-brand-dark">Full Name</label>
                            <input type="text" name="full_name" class="form-control bg-light" value="<?= e($customer['full_name']) ?>" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-bold small text-brand-dark">Email Address</label>
                            <input type="email" class="form-control bg-light" value="<?= e($customer['email']) ?>" disabled>
                            <small class="text-muted">Email is locked to your order history.</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-bold small text-brand-dark">Phone (WhatsApp)</label>
                            <input type="tel" name="phone" class="form-control bg-light" value="<?= e($customer['phone'] ?? '') ?>" placeholder="0321-2907361">
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-bold small text-brand-dark">City</label>
                            <select name="city" class="form-select bg-light">
                                <?php
                                $cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Multan', 'Faisalabad', 'Other City'];
                                foreach ($cities as $ct) {
                                    $sel = ($customer['city'] === $ct) ? 'selected' : '';
                                    echo "<option value=\"{$ct}\" {$sel}>{$ct}</option>";
                                }
                                ?>
                            </select>
                        </div>

                        <div class="mb-4">
                            <label class="form-label fw-bold small text-brand-dark">Default Delivery Address</label>
                            <textarea name="address" rows="2" class="form-control bg-light" placeholder="Street / House details"><?= e($customer['address'] ?? '') ?></textarea>
                        </div>

                        <button type="submit" class="btn btn-brand-green text-dark fw-bold w-100 py-2 rounded-3 shadow-sm">
                            <i class="fa-solid fa-floppy-disk me-1"></i> Update Profile
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
