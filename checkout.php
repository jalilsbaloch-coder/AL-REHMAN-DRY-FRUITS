<?php
/**
 * AL REHMAN DRY FRUITS
 * Checkout & Order Placement (checkout.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

// Verify cart has items
if (empty($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
    set_flash_message('warning', 'Your shopping cart is empty. Please select dry fruits to purchase.');
    header('Location: products.php');
    exit();
}

// Re-verify cart items and calculate actual total directly from MySQL
$cart_ids = array_keys($_SESSION['cart']);
$placeholders = implode(',', array_fill(0, count($cart_ids), '?'));

$stmt = $pdo->prepare("
    SELECT p.id, p.name, p.price, p.stock_quantity, p.image, c.name AS category_name
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE p.id IN ({$placeholders}) AND p.status = 'active'
");
$stmt->execute($cart_ids);
$db_products = $stmt->fetchAll();

$verified_items = [];
$total_amount = 0.0;
$has_stock_issues = false;

foreach ($db_products as $prod) {
    $pid = (int)$prod['id'];
    $req_qty = (int)($_SESSION['cart'][$pid]['quantity'] ?? 1);
    $available_stock = (int)$prod['stock_quantity'];

    if ($available_stock <= 0) {
        $has_stock_issues = true;
        set_flash_message('danger', "Product '{$prod['name']}' is out of stock. Please remove it from your cart to proceed.");
    } elseif ($req_qty > $available_stock) {
        $has_stock_issues = true;
        set_flash_message('warning', "Only {$available_stock} units available for '{$prod['name']}'. Please adjust quantity in cart.");
    }

    $unit_price = (float)$prod['price'];
    $line_total = $req_qty * $unit_price;
    $total_amount += $line_total;

    $verified_items[] = [
        'id' => $pid,
        'name' => $prod['name'],
        'category_name' => $prod['category_name'],
        'price' => $unit_price,
        'quantity' => $req_qty,
        'stock' => $available_stock,
        'image' => $prod['image'],
        'line_total' => $line_total
    ];
}

if (empty($verified_items)) {
    set_flash_message('danger', 'None of the items in your cart are currently available for purchase.');
    header('Location: cart.php');
    exit();
}

$errors = [];
$form_data = [
    'customer_name' => '',
    'email' => '',
    'phone' => '',
    'address' => '',
    'city' => '',
    'notes' => ''
];

// Handle Order Confirmation POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $submitted_token = $_POST['csrf_token'] ?? '';
    if (!verify_csrf_token($submitted_token)) {
        $errors[] = 'Invalid or expired session security token. Please try submitting again.';
    }

    $form_data['customer_name'] = sanitize($_POST['customer_name'] ?? '');
    $form_data['email'] = sanitize($_POST['email'] ?? '');
    $form_data['phone'] = sanitize($_POST['phone'] ?? '');
    $form_data['address'] = sanitize($_POST['address'] ?? '');
    $form_data['city'] = sanitize($_POST['city'] ?? '');
    $form_data['notes'] = sanitize($_POST['notes'] ?? '');

    // Server-Side Field Validation
    if (empty($form_data['customer_name'])) {
        $errors[] = 'Please enter your full recipient name.';
    }
    if (empty($form_data['email']) || !filter_var($form_data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please enter a valid email address for order confirmation.';
    }
    if (empty($form_data['phone'])) {
        $errors[] = 'Please provide a valid contact phone number.';
    }
    if (empty($form_data['address'])) {
        $errors[] = 'Please provide the delivery street address.';
    }
    if (empty($form_data['city'])) {
        $errors[] = 'Please specify the delivery city.';
    }

    if ($has_stock_issues) {
        $errors[] = 'Some items in your cart exceed available stock. Please return to cart to review.';
    }

    // Process Order Creation Transaction
    if (empty($errors)) {
        try {
            $pdo->beginTransaction();

            $logged_in_customer_id = !empty($_SESSION['customer_id']) ? (int)$_SESSION['customer_id'] : null;

            // 1. Insert into orders table
            $stmt_order = $pdo->prepare("
                INSERT INTO orders (customer_id, customer_name, email, phone, address, city, notes, total_amount, status, created_at)
                VALUES (:customer_id, :customer_name, :email, :phone, :address, :city, :notes, :total_amount, 'Pending', NOW())
            ");
            $stmt_order->execute([
                ':customer_id'   => $logged_in_customer_id,
                ':customer_name' => $form_data['customer_name'],
                ':email'         => $form_data['email'],
                ':phone'         => $form_data['phone'],
                ':address'       => $form_data['address'],
                ':city'          => $form_data['city'],
                ':notes'         => $form_data['notes'],
                ':total_amount'  => $total_amount
            ]);

            $order_id = (int)$pdo->lastInsertId();

            // 2. Insert line items & decrement stock quantity
            $stmt_item = $pdo->prepare("
                INSERT INTO order_items (order_id, product_id, quantity, price)
                VALUES (:order_id, :product_id, :quantity, :price)
            ");

            $stmt_stock = $pdo->prepare("
                UPDATE products 
                SET stock_quantity = stock_quantity - :qty 
                WHERE id = :id AND stock_quantity >= :qty
            ");

            foreach ($verified_items as $item) {
                // Insert order item with authoritative DB price
                $stmt_item->execute([
                    ':order_id'   => $order_id,
                    ':product_id' => $item['id'],
                    ':quantity'   => $item['quantity'],
                    ':price'      => $item['price']
                ]);

                // Update inventory
                $stmt_stock->execute([
                    ':qty' => $item['quantity'],
                    ':id'  => $item['id']
                ]);

                if ($stmt_stock->rowCount() === 0) {
                    throw new Exception("Insufficient stock for product: " . $item['name']);
                }
            }

            // Commit complete order
            $pdo->commit();

            // Clear session cart
            $_SESSION['cart'] = [];
            $_SESSION['last_order_id'] = $order_id;

            header("Location: order-success.php?id={$order_id}");
            exit();

        } catch (Exception $e) {
            $pdo->rollBack();
            error_log("Order placement transaction error: " . $e->getMessage());
            $errors[] = 'Failed to process order due to inventory changes or database error: ' . $e->getMessage();
        }
    }
}

$page_title = 'Checkout | AL REHMAN DRY FRUITS';
include __DIR__ . '/includes/header.php';
?>

<!-- Page Header -->
<div class="page-header py-4 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <h1 class="display-6 font-heading text-white fw-bold mb-1">Order Checkout</h1>
        <p class="text-light-muted mb-0 small">Provide your delivery details to confirm your dry fruit order.</p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger alert-dismissible fade show shadow-sm mb-4" role="alert">
            <h6 class="alert-heading fw-bold mb-1"><i class="fa-solid fa-triangle-exclamation me-1"></i> Please resolve the following before completing your order:</h6>
            <ul class="mb-0 small ps-3">
                <?php foreach ($errors as $err): ?>
                    <li><?= e($err) ?></li>
                <?php endforeach; ?>
            </ul>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    <?php endif; ?>

    <form method="POST" action="checkout.php" novalidate>
        <?= csrf_field() ?>

        <div class="row g-4">
            <!-- Delivery Details Column -->
            <div class="col-lg-7">
                <div class="card border-0 shadow-sm bg-white rounded-4 p-4 p-md-5 mb-4">
                    <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Recipient Information</span>
                    <h3 class="font-heading mb-4">Delivery & Contact Details</h3>

                    <div class="mb-3">
                        <label for="customer_name" class="form-label fw-semibold small">Full Recipient Name <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" id="customer_name" name="customer_name" placeholder="e.g. Tariq Mehmood" value="<?= e($form_data['customer_name']) ?>" required>
                    </div>

                    <div class="row g-3 mb-3">
                        <div class="col-md-6">
                            <label for="email" class="form-label fw-semibold small">Email Address <span class="text-danger">*</span></label>
                            <input type="email" class="form-control" id="email" name="email" placeholder="e.g. tariq@gmail.com" value="<?= e($form_data['email']) ?>" required>
                        </div>
                        <div class="col-md-6">
                            <label for="phone" class="form-label fw-semibold small">Phone / Mobile <span class="text-danger">*</span></label>
                            <input type="tel" class="form-control" id="phone" name="phone" placeholder="e.g. 0321-2907361" value="<?= e($form_data['phone']) ?>" required>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="address" class="form-label fw-semibold small">Complete Delivery Street Address <span class="text-danger">*</span></label>
                        <textarea class="form-control" id="address" name="address" rows="2" placeholder="House/Apartment #, Street, Sector / Area" required><?= e($form_data['address']) ?></textarea>
                    </div>

                    <div class="mb-3">
                        <label for="city" class="form-label fw-semibold small">City <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" id="city" name="city" placeholder="e.g. Lahore, Karachi, Islamabad" value="<?= e($form_data['city']) ?>" required>
                    </div>

                    <div class="mb-2">
                        <label for="notes" class="form-label fw-semibold small">Order Notes / Instructions (Optional)</label>
                        <textarea class="form-control" id="notes" name="notes" rows="2" placeholder="Any specific packing or delivery instructions..."><?= e($form_data['notes']) ?></textarea>
                    </div>
                </div>

                <!-- Payment Method Section -->
                <div class="card border-0 shadow-sm bg-white rounded-4 p-4">
                    <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Payment Terms</span>
                    <h5 class="font-heading mb-3">Payment Method</h5>

                    <div class="form-check p-3 rounded-3 bg-warm-light border mb-0 d-flex align-items-center gap-3">
                        <input class="form-check-input ms-0 mt-0" type="radio" name="payment_method" id="cod" checked disabled>
                        <label class="form-check-label w-100" for="cod">
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="fw-semibold text-brand-primary"><i class="fa-solid fa-hand-holding-dollar me-2 text-gold"></i> Cash on Delivery (COD) / Direct Settlement</span>
                                <span class="badge bg-gold text-dark">Standard</span>
                            </div>
                            <small class="text-muted d-block mt-1">Payment is collected upon dispatch or safe delivery to your specified address.</small>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Order Review Column -->
            <div class="col-lg-5">
                <div class="card border-0 shadow-sm bg-white rounded-4 p-4 p-md-5 sticky-top" style="top: 100px;">
                    <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
                        <h4 class="font-heading text-brand-primary mb-0">Your Order</h4>
                        <a href="cart.php" class="small text-decoration-none text-brand-primary">Edit Cart</a>
                    </div>

                    <div class="order-items-scroll mb-3" style="max-height: 280px; overflow-y: auto;">
                        <?php foreach ($verified_items as $item): ?>
                            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                                <div class="d-flex align-items-center gap-2">
                                    <img src="<?= e(get_product_image_src($item['image'], $item['name'])) ?>" 
                                         alt="<?= e($item['name']) ?>" 
                                         class="rounded border" 
                                         style="width: 48px; height: 48px; object-fit: cover;">
                                    <div>
                                        <h6 class="font-heading text-dark mb-0 small"><?= e($item['name']) ?></h6>
                                        <small class="text-muted"><?= (int)$item['quantity'] ?> × <?= format_currency($item['price']) ?></small>
                                    </div>
                                </div>
                                <span class="fw-semibold small text-brand-primary">
                                    <?= format_currency($item['line_total']) ?>
                                </span>
                            </div>
                        <?php endforeach; ?>
                    </div>

                    <div class="d-flex justify-content-between mb-2 small text-muted">
                        <span>Items Subtotal:</span>
                        <span class="fw-semibold text-dark"><?= format_currency($total_amount) ?></span>
                    </div>

                    <div class="d-flex justify-content-between mb-3 small text-muted">
                        <span>Fulfillment / Dispatch:</span>
                        <span class="text-success fw-semibold">Confirmed on Order</span>
                    </div>

                    <hr class="my-3">

                    <div class="d-flex justify-content-between align-items-baseline mb-4">
                        <span class="h5 font-heading mb-0">Grand Total:</span>
                        <span class="h3 font-heading text-brand-primary fw-bold mb-0">
                            <?= format_currency($total_amount) ?>
                        </span>
                    </div>

                    <button type="submit" class="btn btn-brand-gold btn-lg w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2" <?= $has_stock_issues ? 'disabled' : '' ?>>
                        <i class="fa-solid fa-check-to-slot"></i> Place & Confirm Order
                    </button>

                    <div class="text-center mt-3 small text-muted">
                        <i class="fa-solid fa-lock me-1 text-gold"></i> Orders are recorded directly in the database.
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
