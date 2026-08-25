<?php
/**
 * AL REHMAN DRY FRUITS
 * Product Details Page (product-details.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

$product_id = isset($_GET['id']) && is_numeric($_GET['id']) ? (int)$_GET['id'] : 0;
$product = null;
$related_products = [];

if ($product_id > 0) {
    // 1. Fetch main product details
    $stmt = $pdo->prepare("
        SELECT p.*, c.name AS category_name, c.id AS cat_id
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.id = :id AND p.status = 'active'
        LIMIT 1
    ");
    $stmt->execute([':id' => $product_id]);
    $product = $stmt->fetch();

    // 2. Fetch related products from the same category
    if ($product) {
        $stmt_related = $pdo->prepare("
            SELECT p.*, c.name AS category_name
            FROM products p
            JOIN categories c ON p.category_id = c.id
            WHERE p.category_id = :cat_id AND p.id != :curr_id AND p.status = 'active'
            ORDER BY p.id DESC
            LIMIT 3
        ");
        $stmt_related->execute([
            ':cat_id' => $product['cat_id'],
            ':curr_id' => $product_id
        ]);
        $related_products = $stmt_related->fetchAll();
    }
}

$page_title = $product ? e($product['name']) . ' | Product Details' : 'Product Not Found';
include __DIR__ . '/includes/header.php';
?>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <?php if (!$product): ?>
        <!-- Product Not Found State -->
        <div class="card p-5 text-center border-0 shadow-sm bg-white rounded-4 my-4">
            <div class="py-4">
                <i class="fa-solid fa-box-archive fa-4x text-muted mb-3"></i>
                <h2 class="font-heading display-6 mb-2">Product Not Found</h2>
                <p class="text-muted max-w-500 mx-auto mb-4">
                    The dry fruit product you requested does not exist or may have been removed from our active inventory.
                </p>
                <a href="products.php" class="btn btn-brand-primary btn-lg px-4">
                    <i class="fa-solid fa-bag-shopping me-2"></i> Browse All Dry Fruits
                </a>
            </div>
        </div>
    <?php else: ?>
        <!-- Breadcrumb Navigation -->
        <nav aria-label="breadcrumb" class="mb-4">
            <ol class="breadcrumb small">
                <li class="breadcrumb-item"><a href="index.php" class="text-decoration-none text-muted">Home</a></li>
                <li class="breadcrumb-item"><a href="products.php" class="text-decoration-none text-muted">Shop</a></li>
                <li class="breadcrumb-item"><a href="products.php?category=<?= (int)$product['cat_id'] ?>" class="text-decoration-none text-muted"><?= e($product['category_name']) ?></a></li>
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page"><?= e($product['name']) ?></li>
            </ol>
        </nav>

        <!-- Main Product Card -->
        <div class="card border-0 shadow-sm bg-white rounded-4 overflow-hidden mb-5">
            <div class="row g-0">
                <!-- Large Product Image -->
                <div class="col-lg-6 bg-warm-light p-4 p-md-5 d-flex align-items-center justify-content-center">
                    <div class="product-details-img-container rounded-3 overflow-hidden shadow-sm w-100 text-center">
                        <img src="<?= e(get_product_image_src($product['image'], $product['name'])) ?>" 
                             alt="<?= e($product['name']) ?>" 
                             class="img-fluid rounded-3 product-detail-main-img" 
                             style="max-height: 420px; object-fit: cover; width: 100%;">
                    </div>
                </div>

                <!-- Product Information & Action Panel -->
                <div class="col-lg-6 p-4 p-md-5 d-flex flex-column">
                    <div class="mb-auto">
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <span class="badge bg-gold text-dark text-uppercase px-3 py-2 fw-semibold">
                                <i class="fa-solid fa-tag me-1"></i> <?= e($product['category_name']) ?>
                            </span>
                            <?php if ((int)$product['stock_quantity'] > 0): ?>
                                <span class="badge bg-success-subtle text-success border border-success px-3 py-2">
                                    <i class="fa-solid fa-circle-check me-1"></i> In Stock (<?= (int)$product['stock_quantity'] ?> available)
                                </span>
                            <?php else: ?>
                                <span class="badge bg-danger-subtle text-danger border border-danger px-3 py-2">
                                    <i class="fa-solid fa-circle-xmark me-1"></i> Out of Stock
                                </span>
                            <?php endif; ?>
                        </div>

                        <h1 class="display-6 font-heading text-brand-primary fw-bold mb-3">
                            <?= e($product['name']) ?>
                        </h1>

                        <div class="product-price-box p-3 bg-warm-light rounded-3 mb-4 d-flex align-items-baseline gap-2 border">
                            <span class="h2 font-heading text-brand-primary fw-bold mb-0">
                                <?= format_currency($product['price']) ?>
                            </span>
                            <span class="text-muted small">/ Pack (Standard Weight)</span>
                        </div>

                        <h6 class="text-uppercase text-gold fw-bold small letter-spacing-1 mb-2">Product Description</h6>
                        <p class="text-muted leading-relaxed mb-4">
                            <?= nl2br(e($product['description'])) ?>
                        </p>

                        <div class="border-top pt-3 mb-4">
                            <div class="row g-2 text-muted small">
                                <div class="col-6"><i class="fa-solid fa-leaf text-gold me-2"></i>100% Pure & Natural</div>
                                <div class="col-6"><i class="fa-solid fa-shield-halved text-gold me-2"></i>Quality Hand-Sorted</div>
                                <div class="col-6"><i class="fa-solid fa-box text-gold me-2"></i>Airtight Fresh Pack</div>
                                <div class="col-6"><i class="fa-solid fa-truck text-gold me-2"></i>Quick Local Dispatch</div>
                            </div>
                        </div>
                    </div>

                    <!-- Add to Cart Form -->
                    <div class="pt-3 border-top">
                        <?php if ((int)$product['stock_quantity'] > 0): ?>
                            <form action="cart.php" method="POST" class="row g-3 align-items-center">
                                <?= csrf_field() ?>
                                <input type="hidden" name="action" value="add">
                                <input type="hidden" name="product_id" value="<?= (int)$product['id'] ?>">

                                <div class="col-sm-5 col-6">
                                    <label class="form-label small text-muted mb-1">Quantity</label>
                                    <div class="input-group">
                                        <button class="btn btn-outline-secondary qty-btn-minus" type="button"><i class="fa-solid fa-minus"></i></button>
                                        <input type="number" name="quantity" class="form-control text-center qty-input" value="1" min="1" max="<?= (int)$product['stock_quantity'] ?>">
                                        <button class="btn btn-outline-secondary qty-btn-plus" type="button"><i class="fa-solid fa-plus"></i></button>
                                    </div>
                                </div>

                                <div class="col-sm-7 col-6 d-grid">
                                    <label class="form-label small text-muted mb-1 d-none d-sm-block">&nbsp;</label>
                                    <button type="submit" class="btn btn-brand-primary btn-lg d-flex align-items-center justify-content-center gap-2">
                                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                                    </button>
                                </div>
                            </form>
                        <?php else: ?>
                            <div class="alert alert-warning mb-0" role="alert">
                                <i class="fa-solid fa-triangle-exclamation me-2"></i> This item is currently out of stock. Please check back soon or browse our other dry fruit offerings.
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Related Products -->
        <?php if (!empty($related_products)): ?>
            <div class="my-5">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Similar Items</span>
                        <h3 class="font-heading mb-0">Related Dry Fruits</h3>
                    </div>
                    <a href="products.php?category=<?= (int)$product['cat_id'] ?>" class="btn btn-outline-dark btn-sm">
                        View All in <?= e($product['category_name']) ?>
                    </a>
                </div>

                <div class="row g-4">
                    <?php foreach ($related_products as $rel): ?>
                        <div class="col-12 col-md-4">
                            <div class="card product-card h-100 shadow-sm border-0">
                                <div class="product-card-img-wrapper">
                                    <img src="<?= e(get_product_image_src($rel['image'], $rel['name'])) ?>" alt="<?= e($rel['name']) ?>" loading="lazy">
                                    <span class="stock-badge bg-success text-white">In Stock</span>
                                </div>
                                <div class="card-body p-3 d-flex flex-column">
                                    <h6 class="font-heading mb-1">
                                        <a href="product-details.php?id=<?= (int)$rel['id'] ?>" class="text-dark text-decoration-none">
                                            <?= e($rel['name']) ?>
                                        </a>
                                    </h6>
                                    <p class="text-muted small flex-grow-1 line-clamp-2"><?= e($rel['description']) ?></p>
                                    <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                                        <span class="font-heading text-brand-primary fw-bold"><?= format_currency($rel['price']) ?></span>
                                        <a href="product-details.php?id=<?= (int)$rel['id'] ?>" class="btn btn-outline-brand-primary btn-sm">
                                            View
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>
    <?php endif; ?>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
