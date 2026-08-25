<?php
/**
 * AL REHMAN DRY FRUITS
 * Product Catalog & Shop (products.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

// 1. Sanitize query filters
$search_query = sanitize($_GET['q'] ?? '');
$category_id = isset($_GET['category']) && is_numeric($_GET['category']) ? (int)$_GET['category'] : 0;
$sort = sanitize($_GET['sort'] ?? 'newest');

// 2. Fetch all categories for filter dropdown / sidebar
$stmt_cats = $pdo->prepare("
    SELECT c.*, COUNT(p.id) AS active_product_count 
    FROM categories c
    LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
    GROUP BY c.id 
    ORDER BY c.name ASC
");
$stmt_cats->execute();
$categories = $stmt_cats->fetchAll();

// 3. Build dynamic SQL query for active products
$sql = "
    SELECT p.*, c.name AS category_name
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE p.status = 'active'
";
$params = [];

if ($category_id > 0) {
    $sql .= " AND p.category_id = :category_id";
    $params[':category_id'] = $category_id;
}

if (!empty($search_query)) {
    $sql .= " AND (p.name LIKE :query OR p.description LIKE :query_desc OR c.name LIKE :query_cat)";
    $params[':query'] = "%{$search_query}%";
    $params[':query_desc'] = "%{$search_query}%";
    $params[':query_cat'] = "%{$search_query}%";
}

// Apply sorting
switch ($sort) {
    case 'price_asc':
        $sql .= " ORDER BY p.price ASC";
        break;
    case 'price_desc':
        $sql .= " ORDER BY p.price DESC";
        break;
    case 'name_asc':
        $sql .= " ORDER BY p.name ASC";
        break;
    case 'newest':
    default:
        $sql .= " ORDER BY p.id DESC";
        break;
}

$stmt_products = $pdo->prepare($sql);
$stmt_products->execute($params);
$products = $stmt_products->fetchAll();

// Find active category name if selected
$active_category_name = 'All Dry Fruits';
if ($category_id > 0) {
    foreach ($categories as $cat) {
        if ((int)$cat['id'] === $category_id) {
            $active_category_name = $cat['name'];
            break;
        }
    }
}

$page_title = 'Shop Dry Fruits | Fresh Quality Selection';
include __DIR__ . '/includes/header.php';
?>

<!-- Shop Page Header -->
<div class="page-header py-5 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <span class="badge bg-gold text-dark text-uppercase px-3 py-1 mb-2">Our Fresh Catalog</span>
        <h1 class="display-5 font-heading text-white fw-bold mb-2">Shop <?= e($active_category_name) ?></h1>
        <p class="lead text-light-muted max-w-700 mx-auto mb-0">
            Explore 100% natural, hand-selected almonds, pistachios, cashews, walnuts, dates, and dry fruit assortments.
        </p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <!-- Filter & Search Bar -->
    <div class="card p-3 p-md-4 mb-4 border-0 shadow-sm bg-white">
        <form method="GET" action="products.php" class="row g-3 align-items-center">
            <!-- Search Keyword -->
            <div class="col-lg-5 col-md-6">
                <div class="input-group">
                    <span class="input-group-text bg-warm-light border-end-0"><i class="fa-solid fa-magnifying-glass text-gold"></i></span>
                    <input type="text" name="q" class="form-control border-start-0 ps-0" placeholder="Search dry fruits by name..." value="<?= e($search_query) ?>">
                </div>
            </div>

            <!-- Category Filter -->
            <div class="col-lg-3 col-md-6">
                <select name="category" class="form-select" onchange="this.form.submit()">
                    <option value="0">All Categories (<?= count($products) ?> items)</option>
                    <?php foreach ($categories as $cat): ?>
                        <option value="<?= (int)$cat['id'] ?>" <?= $category_id === (int)$cat['id'] ? 'selected' : '' ?>>
                            <?= e($cat['name']) ?> (<?= (int)$cat['active_product_count'] ?>)
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <!-- Sort By -->
            <div class="col-lg-3 col-md-6">
                <select name="sort" class="form-select" onchange="this.form.submit()">
                    <option value="newest" <?= $sort === 'newest' ? 'selected' : '' ?>>Sort by: Newest</option>
                    <option value="price_asc" <?= $sort === 'price_asc' ? 'selected' : '' ?>>Price: Low to High</option>
                    <option value="price_desc" <?= $sort === 'price_desc' ? 'selected' : '' ?>>Price: High to Low</option>
                    <option value="name_asc" <?= $sort === 'name_asc' ? 'selected' : '' ?>>Name: A to Z</option>
                </select>
            </div>

            <!-- Filter Buttons -->
            <div class="col-lg-1 col-md-6 d-grid">
                <button type="submit" class="btn btn-brand-primary" title="Apply Filter">
                    <i class="fa-solid fa-filter"></i>
                </button>
            </div>
        </form>

        <?php if (!empty($search_query) || $category_id > 0): ?>
            <div class="mt-3 pt-3 border-top d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div class="small text-muted">
                    Showing results for: 
                    <?php if (!empty($search_query)): ?>
                        <span class="badge bg-light text-dark border me-1">Search: "<?= e($search_query) ?>"</span>
                    <?php endif; ?>
                    <?php if ($category_id > 0): ?>
                        <span class="badge bg-gold text-dark me-1">Category: <?= e($active_category_name) ?></span>
                    <?php endif; ?>
                </div>
                <a href="products.php" class="text-decoration-none small text-danger">
                    <i class="fa-solid fa-xmark me-1"></i> Clear Filters
                </a>
            </div>
        <?php endif; ?>
    </div>

    <!-- Product Grid -->
    <div class="row g-4">
        <?php if (empty($products)): ?>
            <div class="col-12 text-center py-5 bg-white rounded-3 border">
                <div class="py-4">
                    <i class="fa-solid fa-seedling fa-3x text-muted mb-3"></i>
                    <h4 class="font-heading text-dark">No Products Found</h4>
                    <p class="text-muted max-w-500 mx-auto mb-4">
                        We couldn't find any products matching your current search or category criteria. Try resetting the filters.
                    </p>
                    <a href="products.php" class="btn btn-brand-primary">
                        <i class="fa-solid fa-rotate-left me-2"></i> View All Products
                    </a>
                </div>
            </div>
        <?php else: ?>
            <?php foreach ($products as $product): ?>
                <div class="col-12 col-sm-6 col-lg-4">
                    <div class="card product-card h-100 shadow-sm border-0">
                        <div class="product-card-img-wrapper">
                            <img src="<?= e(get_product_image_src($product['image'], $product['name'])) ?>" alt="<?= e($product['name']) ?>" loading="lazy">
                            <?php if ((int)$product['stock_quantity'] > 0): ?>
                                <span class="stock-badge bg-success text-white">
                                    <i class="fa-solid fa-check me-1"></i> In Stock (<?= (int)$product['stock_quantity'] ?>)
                                </span>
                            <?php else: ?>
                                <span class="stock-badge bg-danger text-white">
                                    <i class="fa-solid fa-ban me-1"></i> Out of Stock
                                </span>
                            <?php endif; ?>
                        </div>
                        <div class="card-body d-flex flex-column p-3 p-md-4">
                            <span class="badge bg-light text-dark border align-self-start mb-2"><?= e($product['category_name']) ?></span>
                            <h5 class="card-title font-heading mb-2">
                                <a href="product-details.php?id=<?= (int)$product['id'] ?>" class="text-dark text-decoration-none">
                                    <?= e($product['name']) ?>
                                </a>
                            </h5>
                            <p class="card-text text-muted small flex-grow-1 line-clamp-2">
                                <?= e($product['description']) ?>
                            </p>
                            <div class="d-flex justify-content-between align-items-center pt-3 border-top mt-3">
                                <div>
                                    <span class="text-muted small d-block">Price</span>
                                    <span class="h5 font-heading text-brand-primary fw-bold mb-0">
                                        <?= format_currency($product['price']) ?>
                                    </span>
                                </div>
                                <div class="d-flex gap-2">
                                    <a href="product-details.php?id=<?= (int)$product['id'] ?>" class="btn btn-outline-secondary btn-sm" title="View Details">
                                        <i class="fa-regular fa-eye"></i> Details
                                    </a>
                                    <?php if ((int)$product['stock_quantity'] > 0): ?>
                                        <form action="cart.php" method="POST" class="d-inline">
                                            <?= csrf_field() ?>
                                            <input type="hidden" name="action" value="add">
                                            <input type="hidden" name="product_id" value="<?= (int)$product['id'] ?>">
                                            <input type="hidden" name="quantity" value="1">
                                            <button type="submit" class="btn btn-brand-primary btn-sm d-inline-flex align-items-center gap-1" title="Add to Cart">
                                                <i class="fa-solid fa-cart-plus"></i> Add
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
