<?php
/**
 * AL REHMAN DRY FRUITS
 * Homepage (index.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

// 1. Fetch Active Featured Products (Limit to 6)
$stmt_featured = $pdo->prepare("
    SELECT p.*, c.name AS category_name 
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE p.status = 'active'
    ORDER BY p.id DESC
    LIMIT 6
");
$stmt_featured->execute();
$featured_products = $stmt_featured->fetchAll();

// 2. Fetch Categories with product counts
$stmt_cats = $pdo->prepare("
    SELECT c.*, COUNT(p.id) AS product_count
    FROM categories c
    LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
    GROUP BY c.id
    ORDER BY c.name ASC
");
$stmt_cats->execute();
$categories = $stmt_cats->fetchAll();

// 3. Fetch Recent Gallery items (Limit to 4)
$stmt_gallery = $pdo->prepare("SELECT * FROM gallery ORDER BY id DESC LIMIT 4");
$stmt_gallery->execute();
$gallery_items = $stmt_gallery->fetchAll();

$page_title = 'Premium & Fresh Natural Dry Fruits Store';
include __DIR__ . '/includes/header.php';
?>

<!-- Hero Section -->
<section class="hero-section text-light py-5">
    <div class="container py-lg-4">
        <div class="row align-items-center g-5">
            <div class="col-lg-7">
                <span class="badge bg-gold text-dark text-uppercase px-3 py-2 fw-semibold mb-3">
                    <i class="fa-solid fa-leaf me-1"></i> Pure, Fresh & Natural
                </span>
                <h1 class="display-4 font-heading text-white fw-bold mb-3">
                    Premium Quality Dry Fruits Handpicked For Your Wellness
                </h1>
                <p class="lead text-light-muted mb-4 pe-lg-4">
                    Welcome to <strong>AL REHMAN DRY FRUITS</strong>. We bring you hand-sorted almonds, roasted pistachios, creamy cashews, organic walnuts, and sweet succulent dates packaged with freshness.
                </p>
                <div class="d-flex flex-wrap gap-3">
                    <a href="products.php" class="btn btn-brand-gold btn-lg px-4 d-inline-flex align-items-center gap-2">
                        <i class="fa-solid fa-bag-shopping"></i> Shop Now
                    </a>
                    <a href="#categories" class="btn btn-outline-brand-light btn-lg px-4 d-inline-flex align-items-center gap-2">
                        <i class="fa-solid fa-layer-group"></i> Explore Categories
                    </a>
                </div>
            </div>
            <div class="col-lg-5">
                <div class="hero-card-showcase p-4 p-md-5 rounded-4 shadow-lg text-center position-relative">
                    <div class="hero-badge-circle mx-auto mb-3">
                        <i class="fa-solid fa-seedling fa-2x text-gold"></i>
                    </div>
                    <h3 class="text-white font-heading mb-2">AL REHMAN DRY FRUITS</h3>
                    <p class="text-light-muted small mb-4">Finest Harvest • Airtight Packing • Direct Dispatch</p>
                    <div class="row g-2 text-start">
                        <div class="col-6">
                            <div class="p-2 rounded bg-black-20 border border-secondary text-center">
                                <i class="fa-solid fa-check text-gold me-1"></i>
                                <span class="small text-white">100% Authentic</span>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="p-2 rounded bg-black-20 border border-secondary text-center">
                                <i class="fa-solid fa-check text-gold me-1"></i>
                                <span class="small text-white">Carefully Sorted</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Flash Message Container -->
<div class="container">
    <?php render_flash_message(); ?>
</div>

<!-- Product Categories Section -->
<section id="categories" class="py-5 bg-white border-bottom">
    <div class="container py-2">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Fresh Selections</span>
            <h2 class="font-heading display-6 mb-2">Browse By Category</h2>
            <p class="text-muted">Explore our authentic range of fresh dry fruits sourced with care.</p>
        </div>

        <div class="row g-4 justify-content-center">
            <?php if (empty($categories)): ?>
                <div class="col-12 text-center text-muted py-4">No categories currently available.</div>
            <?php else: ?>
                <?php foreach ($categories as $cat): ?>
                    <div class="col-6 col-md-4 col-lg-3">
                        <a href="products.php?category=<?= (int)$cat['id'] ?>" class="category-card text-decoration-none d-block p-4 text-center rounded-3 h-100 border">
                            <div class="category-icon-wrapper mb-3 mx-auto">
                                <i class="fa-solid fa-seedling text-gold fa-xl"></i>
                            </div>
                            <h5 class="font-heading text-dark mb-1"><?= e($cat['name']) ?></h5>
                            <span class="badge bg-warm-light text-muted border small"><?= (int)$cat['product_count'] ?> Products</span>
                        </a>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- Featured Products Section -->
<section class="py-5 bg-warm-light">
    <div class="container py-2">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
            <div>
                <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Customer Favorites</span>
                <h2 class="font-heading display-6 mb-1">Featured Dry Fruits</h2>
                <p class="text-muted mb-0">Our most popular, fresh, and premium dry fruit selections.</p>
            </div>
            <a href="products.php" class="btn btn-outline-dark btn-sm d-inline-flex align-items-center gap-1">
                View All Products <i class="fa-solid fa-arrow-right small"></i>
            </a>
        </div>

        <div class="row g-4">
            <?php if (empty($featured_products)): ?>
                <div class="col-12 text-center text-muted py-5">
                    <i class="fa-solid fa-box-open fa-3x mb-3 text-muted"></i>
                    <p>No products are currently available in the catalog.</p>
                </div>
            <?php else: ?>
                <?php foreach ($featured_products as $product): ?>
                    <div class="col-12 col-sm-6 col-lg-4">
                        <div class="card product-card h-100 shadow-sm border-0">
                            <div class="product-card-img-wrapper">
                                <img src="<?= e(get_product_image_src($product['image'], $product['name'])) ?>" alt="<?= e($product['name']) ?>" loading="lazy">
                                <?php if ((int)$product['stock_quantity'] > 0): ?>
                                    <span class="stock-badge bg-success text-white"><i class="fa-solid fa-check me-1"></i> In Stock</span>
                                <?php else: ?>
                                    <span class="stock-badge bg-danger text-white"><i class="fa-solid fa-ban me-1"></i> Out of Stock</span>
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
                                <div class="d-flex justify-content-between align-items-center pt-2 border-top mt-3">
                                    <div>
                                        <span class="text-muted small d-block">Price</span>
                                        <span class="h5 font-heading text-brand-primary fw-bold mb-0">
                                            <?= format_currency($product['price']) ?>
                                        </span>
                                    </div>
                                    <div class="d-flex gap-1">
                                        <a href="product-details.php?id=<?= (int)$product['id'] ?>" class="btn btn-outline-secondary btn-sm" title="View Details">
                                            <i class="fa-regular fa-eye"></i>
                                        </a>
                                        <?php if ((int)$product['stock_quantity'] > 0): ?>
                                            <form action="cart.php" method="POST" class="d-inline">
                                                <?= csrf_field() ?>
                                                <input type="hidden" name="action" value="add">
                                                <input type="hidden" name="product_id" value="<?= (int)$product['id'] ?>">
                                                <input type="hidden" name="quantity" value="1">
                                                <button type="submit" class="btn btn-brand-primary btn-sm d-inline-flex align-items-center gap-1">
                                                    <i class="fa-solid fa-cart-plus"></i> <span class="d-none d-xl-inline">Add</span>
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
</section>

<!-- Why Choose Us Section -->
<section class="py-5 bg-white border-top border-bottom">
    <div class="container py-2">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Our Commitment</span>
            <h2 class="font-heading display-6 mb-2">Why Choose AL REHMAN DRY FRUITS?</h2>
            <p class="text-muted">We take pride in providing an unmatched standard of freshness, flavor, and service.</p>
        </div>

        <div class="row g-4 text-center">
            <div class="col-md-6 col-lg-3">
                <div class="p-4 rounded-3 h-100 feature-box border">
                    <div class="feature-icon mb-3 mx-auto">
                        <i class="fa-solid fa-shield-halved text-gold fa-2x"></i>
                    </div>
                    <h5 class="font-heading mb-2">Quality-Focused Selection</h5>
                    <p class="text-muted small mb-0">Every batch of dry fruits is inspected and sorted to deliver full-grained, wholesome produce.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="p-4 rounded-3 h-100 feature-box border">
                    <div class="feature-icon mb-3 mx-auto">
                        <i class="fa-solid fa-box text-gold fa-2x"></i>
                    </div>
                    <h5 class="font-heading mb-2">Hygienic Packaging</h5>
                    <p class="text-muted small mb-0">Packed in secure, airtight food-grade materials to preserve natural crispness and aroma.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="p-4 rounded-3 h-100 feature-box border">
                    <div class="feature-icon mb-3 mx-auto">
                        <i class="fa-solid fa-truck-ramp-box text-gold fa-2x"></i>
                    </div>
                    <h5 class="font-heading mb-2">Convenient Ordering</h5>
                    <p class="text-muted small mb-0">Straightforward online cart and order placement with responsive local fulfillment.</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="p-4 rounded-3 h-100 feature-box border">
                    <div class="feature-icon mb-3 mx-auto">
                        <i class="fa-solid fa-headset text-gold fa-2x"></i>
                    </div>
                    <h5 class="font-heading mb-2">Customer Service</h5>
                    <p class="text-muted small mb-0">Dedicated support ready to answer inquiries and assist with wholesale or retail orders.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Gallery Preview Section -->
<?php if (!empty($gallery_items)): ?>
<section class="py-5 bg-warm-light">
    <div class="container py-2">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
            <div>
                <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Visual Showcase</span>
                <h2 class="font-heading display-6 mb-1">Gallery Highlights</h2>
                <p class="text-muted mb-0">A glimpse into our dry fruit collection and packaging standards.</p>
            </div>
            <a href="gallery.php" class="btn btn-outline-dark btn-sm d-inline-flex align-items-center gap-1">
                View Full Gallery <i class="fa-solid fa-arrow-right small"></i>
            </a>
        </div>

        <div class="row g-3">
            <?php foreach ($gallery_items as $item): ?>
                <div class="col-6 col-md-3">
                    <div class="gallery-card rounded-3 overflow-hidden shadow-sm position-relative">
                        <img src="<?= e(get_gallery_image_src($item['image'], $item['title'])) ?>" alt="<?= e($item['title']) ?>" class="img-fluid w-100 gallery-img-thumb" loading="lazy">
                        <div class="gallery-card-overlay p-2 text-center">
                            <span class="text-white small fw-semibold"><?= e($item['title']) ?></span>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>
<?php endif; ?>

<!-- Call To Action Section -->
<section class="py-5 bg-brand-primary text-light">
    <div class="container text-center py-4">
        <div class="max-w-700 mx-auto">
            <span class="brand-badge mb-3"><i class="fa-solid fa-seedling"></i></span>
            <h2 class="display-6 font-heading text-white mb-3">Looking For Healthy, Natural Dry Fruits?</h2>
            <p class="text-light-muted mb-4">
                Explore our complete shop catalog or reach out directly to <strong>AL REHMAN DRY FRUITS</strong> for custom inquiries.
            </p>
            <div class="d-flex flex-wrap justify-content-center gap-3">
                <a href="products.php" class="btn btn-brand-gold btn-lg px-4">
                    <i class="fa-solid fa-bag-shopping me-2"></i> Visit Store
                </a>
                <a href="contact.php" class="btn btn-outline-brand-light btn-lg px-4">
                    <i class="fa-solid fa-envelope me-2"></i> Contact Us
                </a>
            </div>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>
