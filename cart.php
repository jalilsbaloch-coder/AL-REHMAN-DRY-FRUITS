<?php
/**
 * AL REHMAN DRY FRUITS
 * Shopping Cart Management (cart.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

// Initialize cart in session if not exists
if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

// Handle Cart POST Actions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = sanitize($_POST['action'] ?? '');
    $submitted_token = $_POST['csrf_token'] ?? '';

    if (!verify_csrf_token($submitted_token)) {
        set_flash_message('danger', 'Invalid session security token. Please try again.');
        header('Location: cart.php');
        exit();
    }

    if ($action === 'add') {
        $product_id = (int)($_POST['product_id'] ?? 0);
        $quantity = max(1, (int)($_POST['quantity'] ?? 1));

        if ($product_id > 0) {
            // Validate product and stock from MySQL
            $stmt = $pdo->prepare("SELECT id, name, price, stock_quantity, image, status FROM products WHERE id = :id AND status = 'active' LIMIT 1");
            $stmt->execute([':id' => $product_id]);
            $product = $stmt->fetch();

            if ($product) {
                $stock = (int)$product['stock_quantity'];
                if ($stock <= 0) {
                    set_flash_message('danger', "Sorry, '{$product['name']}' is currently out of stock.");
                } else {
                    $current_in_cart = $_SESSION['cart'][$product_id]['quantity'] ?? 0;
                    $new_quantity = $current_in_cart + $quantity;

                    if ($new_quantity > $stock) {
                        $new_quantity = $stock;
                        set_flash_message('warning', "Quantity adjusted to maximum available stock ({$stock} units) for '{$product['name']}'.");
                    } else {
                        set_flash_message('success', "Added {$quantity} × '{$product['name']}' to your shopping cart.");
                    }

                    $_SESSION['cart'][$product_id] = [
                        'id' => (int)$product['id'],
                        'name' => $product['name'],
                        'price' => (float)$product['price'],
                        'image' => $product['image'],
                        'quantity' => $new_quantity
                    ];
                }
            } else {
                set_flash_message('danger', 'The selected dry fruit product was not found.');
            }
        }
        // Redirect back to referring page or cart
        $redirect_to = !empty($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : 'cart.php';
        header("Location: {$redirect_to}");
        exit();
    }

    if ($action === 'update') {
        $quantities = $_POST['quantities'] ?? [];
        if (is_array($quantities)) {
            $updated_count = 0;
            foreach ($quantities as $p_id => $qty) {
                $p_id = (int)$p_id;
                $qty = (int)$qty;

                if (isset($_SESSION['cart'][$p_id])) {
                    if ($qty <= 0) {
                        unset($_SESSION['cart'][$p_id]);
                        $updated_count++;
                    } else {
                        // Check DB stock
                        $stmt = $pdo->prepare("SELECT stock_quantity, name FROM products WHERE id = :id AND status = 'active' LIMIT 1");
                        $stmt->execute([':id' => $p_id]);
                        $product = $stmt->fetch();

                        if ($product) {
                            $stock = (int)$product['stock_quantity'];
                            if ($qty > $stock) {
                                $_SESSION['cart'][$p_id]['quantity'] = $stock;
                                set_flash_message('warning', "Stock limit reached for '{$product['name']}'. Set to {$stock} units.");
                            } else {
                                $_SESSION['cart'][$p_id]['quantity'] = $qty;
                            }
                            $updated_count++;
                        } else {
                            unset($_SESSION['cart'][$p_id]);
                        }
                    }
                }
            }
            if ($updated_count > 0 && empty($_SESSION['flash_message'])) {
                set_flash_message('success', 'Shopping cart quantities updated successfully.');
            }
        }
        header('Location: cart.php');
        exit();
    }

    if ($action === 'remove') {
        $product_id = (int)($_POST['product_id'] ?? 0);
        if (isset($_SESSION['cart'][$product_id])) {
            $item_name = $_SESSION['cart'][$product_id]['name'];
            unset($_SESSION['cart'][$product_id]);
            set_flash_message('info', "'{$item_name}' was removed from your cart.");
        }
        header('Location: cart.php');
        exit();
    }

    if ($action === 'clear') {
        $_SESSION['cart'] = [];
        set_flash_message('info', 'Your shopping cart has been cleared.');
        header('Location: cart.php');
        exit();
    }
}

// Synchronize cart with latest database information
$cart_items = [];
$subtotal = 0.0;

if (!empty($_SESSION['cart'])) {
    $ids = array_keys($_SESSION['cart']);
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    
    $stmt = $pdo->prepare("
        SELECT p.id, p.name, p.price, p.stock_quantity, p.image, c.name AS category_name
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.id IN ({$placeholders}) AND p.status = 'active'
    ");
    $stmt->execute($ids);
    $active_products = $stmt->fetchAll();

    // Map active DB data to cart
    $db_map = [];
    foreach ($active_products as $ap) {
        $db_map[(int)$ap['id']] = $ap;
    }

    foreach ($_SESSION['cart'] as $id => $cart_row) {
        if (isset($db_map[$id])) {
            $db_item = $db_map[$id];
            $stock = (int)$db_item['stock_quantity'];
            $req_qty = (int)$cart_row['quantity'];

            // Bound quantity by stock
            $final_qty = min($req_qty, max(1, $stock));
            $_SESSION['cart'][$id]['quantity'] = $final_qty;
            $_SESSION['cart'][$id]['price'] = (float)$db_item['price'];

            $line_total = $final_qty * (float)$db_item['price'];
            $subtotal += $line_total;

            $cart_items[] = [
                'id' => $id,
                'name' => $db_item['name'],
                'category_name' => $db_item['category_name'],
                'price' => (float)$db_item['price'],
                'stock' => $stock,
                'image' => $db_item['image'],
                'quantity' => $final_qty,
                'line_total' => $line_total
            ];
        } else {
            // Product no longer active or deleted
            unset($_SESSION['cart'][$id]);
        }
    }
}

$page_title = 'Shopping Cart | AL REHMAN DRY FRUITS';
include __DIR__ . '/includes/header.php';
?>

<!-- Page Header -->
<div class="page-header py-4 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <h1 class="display-6 font-heading text-white fw-bold mb-1">Shopping Cart</h1>
        <p class="text-light-muted mb-0 small">Review your selected fresh dry fruits before proceeding to checkout.</p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <?php if (empty($cart_items)): ?>
        <!-- Empty Cart State -->
        <div class="card p-5 text-center border-0 shadow-sm bg-white rounded-4 my-4">
            <div class="py-4">
                <i class="fa-solid fa-bag-shopping fa-4x text-muted mb-3"></i>
                <h3 class="font-heading display-6 mb-2">Your Cart is Empty</h3>
                <p class="text-muted max-w-500 mx-auto mb-4">
                    You haven't added any dry fruits to your shopping cart yet. Discover our fresh selections of almonds, pistachios, cashews, and dates.
                </p>
                <a href="products.php" class="btn btn-brand-primary btn-lg px-4">
                    <i class="fa-solid fa-store me-2"></i> Start Shopping
                </a>
            </div>
        </div>
    <?php else: ?>
        <div class="row g-4">
            <!-- Cart Items Table -->
            <div class="col-lg-8">
                <div class="card border-0 shadow-sm bg-white rounded-4 overflow-hidden">
                    <div class="card-header bg-white p-3 p-md-4 border-bottom d-flex justify-content-between align-items-center">
                        <h5 class="font-heading mb-0 text-brand-primary">Cart Items (<?= count($cart_items) ?>)</h5>
                        <form action="cart.php" method="POST" class="d-inline" onsubmit="return confirm('Are you sure you want to clear your entire cart?');">
                            <?= csrf_field() ?>
                            <input type="hidden" name="action" value="clear">
                            <button type="submit" class="btn btn-outline-danger btn-sm">
                                <i class="fa-solid fa-trash-can me-1"></i> Clear Cart
                            </button>
                        </form>
                    </div>

                    <form action="cart.php" method="POST" id="cartForm">
                        <?= csrf_field() ?>
                        <input type="hidden" name="action" value="update">

                        <div class="table-responsive">
                            <table class="table align-middle mb-0">
                                <thead class="table-light small text-uppercase">
                                    <tr>
                                        <th style="min-width: 240px;">Product</th>
                                        <th class="text-center" style="width: 120px;">Price</th>
                                        <th class="text-center" style="width: 160px;">Quantity</th>
                                        <th class="text-end" style="width: 120px;">Subtotal</th>
                                        <th class="text-center" style="width: 60px;"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php foreach ($cart_items as $item): ?>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center gap-3">
                                                    <img src="<?= e(get_product_image_src($item['image'], $item['name'])) ?>" 
                                                         alt="<?= e($item['name']) ?>" 
                                                         class="rounded-3 border" 
                                                         style="width: 64px; height: 64px; object-fit: cover;">
                                                    <div>
                                                        <a href="product-details.php?id=<?= (int)$item['id'] ?>" class="text-dark fw-semibold text-decoration-none font-heading d-block mb-1">
                                                            <?= e($item['name']) ?>
                                                        </a>
                                                        <span class="badge bg-light text-dark border small"><?= e($item['category_name']) ?></span>
                                                        <small class="text-muted d-block mt-1">Available: <?= (int)$item['stock'] ?></small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="text-center fw-semibold text-brand-primary">
                                                <?= format_currency($item['price']) ?>
                                            </td>
                                            <td>
                                                <div class="input-group input-group-sm mx-auto" style="max-width: 120px;">
                                                    <button class="btn btn-outline-secondary qty-btn-minus" type="button"><i class="fa-solid fa-minus"></i></button>
                                                    <input type="number" 
                                                           name="quantities[<?= (int)$item['id'] ?>]" 
                                                           class="form-control text-center qty-input" 
                                                           value="<?= (int)$item['quantity'] ?>" 
                                                           min="1" 
                                                           max="<?= (int)$item['stock'] ?>">
                                                    <button class="btn btn-outline-secondary qty-btn-plus" type="button"><i class="fa-solid fa-plus"></i></button>
                                                </div>
                                            </td>
                                            <td class="text-end fw-bold text-brand-primary">
                                                <?= format_currency($item['line_total']) ?>
                                            </td>
                                            <td class="text-center">
                                                <button type="submit" 
                                                        name="remove_item" 
                                                        formaction="cart.php" 
                                                        formmethod="POST" 
                                                        onclick="this.form.action.value='remove'; this.form.product_id.value='<?= (int)$item['id'] ?>';"
                                                        class="btn btn-link text-danger p-0" 
                                                        title="Remove item">
                                                    <i class="fa-solid fa-xmark fa-lg"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    <?php endforeach; ?>
                                </tbody>
                            </table>
                        </div>

                        <input type="hidden" name="product_id" id="removeProductId" value="">

                        <div class="card-footer bg-white p-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
                            <a href="products.php" class="btn btn-outline-dark btn-sm">
                                <i class="fa-solid fa-arrow-left me-1"></i> Continue Shopping
                            </a>
                            <button type="submit" class="btn btn-brand-primary btn-sm">
                                <i class="fa-solid fa-rotate me-1"></i> Update Quantities
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Order Summary Sidebar -->
            <div class="col-lg-4">
                <div class="card border-0 shadow-sm bg-white rounded-4 p-4">
                    <h5 class="font-heading text-brand-primary border-bottom pb-3 mb-3">Order Summary</h5>

                    <div class="d-flex justify-content-between mb-2 small text-muted">
                        <span>Items Subtotal:</span>
                        <span class="fw-semibold text-dark"><?= format_currency($subtotal) ?></span>
                    </div>

                    <div class="d-flex justify-content-between mb-2 small text-muted">
                        <span>Local Fulfillment:</span>
                        <span class="text-success fw-semibold">Calculated at Checkout</span>
                    </div>

                    <hr class="my-3">

                    <div class="d-flex justify-content-between align-items-baseline mb-4">
                        <span class="h6 font-heading mb-0">Total Amount:</span>
                        <span class="h4 font-heading text-brand-primary fw-bold mb-0">
                            <?= format_currency($subtotal) ?>
                        </span>
                    </div>

                    <a href="checkout.php" class="btn btn-brand-gold btn-lg w-100 mb-3 d-flex align-items-center justify-content-center gap-2">
                        <i class="fa-solid fa-lock"></i> Proceed to Checkout
                    </a>

                    <div class="p-3 bg-warm-light rounded-3 text-center small text-muted border">
                        <i class="fa-solid fa-shield-check text-gold me-1"></i>
                        <span>Secure Order Dispatch by <strong><?= SITE_NAME ?></strong></span>
                    </div>
                </div>
            </div>
        </div>
    <?php endif; ?>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
