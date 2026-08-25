<?php
/**
 * AL REHMAN DRY FRUITS
 * Public Gallery (gallery.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

// Fetch gallery images from database
$stmt = $pdo->prepare("SELECT * FROM gallery ORDER BY id DESC");
$stmt->execute();
$gallery_items = $stmt->fetchAll();

$page_title = 'Product & Quality Gallery';
include __DIR__ . '/includes/header.php';
?>

<!-- Page Header -->
<div class="page-header py-5 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <span class="badge bg-gold text-dark text-uppercase px-3 py-1 mb-2">Visual Showcase</span>
        <h1 class="display-5 font-heading text-white fw-bold mb-2">Our Dry Fruit Gallery</h1>
        <p class="lead text-light-muted max-w-700 mx-auto mb-0">
            Take a visual tour of our handpicked almonds, pistachios, cashews, walnuts, dates, and premium packaging.
        </p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <?php if (empty($gallery_items)): ?>
        <div class="card p-5 text-center border-0 shadow-sm bg-white rounded-4 my-4">
            <div class="py-4">
                <i class="fa-solid fa-images fa-4x text-muted mb-3"></i>
                <h3 class="font-heading display-6 mb-2">Gallery In Preparation</h3>
                <p class="text-muted max-w-500 mx-auto mb-4">
                    New seasonal harvest photographs and premium packaging collections are being curated for this showcase.
                </p>
                <a href="products.php" class="btn btn-brand-primary btn-lg px-4">
                    <i class="fa-solid fa-bag-shopping me-2"></i> Browse Products
                </a>
            </div>
        </div>
    <?php else: ?>
        <div class="row g-4">
            <?php foreach ($gallery_items as $item): ?>
                <div class="col-12 col-sm-6 col-lg-4">
                    <div class="gallery-full-card card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white">
                        <div class="gallery-full-img-wrapper" style="height: 260px; overflow: hidden; background-color: #f5f0e6;">
                            <img src="<?= e(get_gallery_image_src($item['image'], $item['title'])) ?>" 
                                 alt="<?= e($item['title']) ?>" 
                                 class="w-100 h-100 object-fit-cover transition-transform" 
                                 loading="lazy">
                        </div>
                        <div class="card-body p-3 text-center border-top">
                            <h5 class="font-heading text-brand-primary mb-1"><?= e($item['title']) ?></h5>
                            <small class="text-muted">Added <?= date('M d, Y', strtotime($item['created_at'])) ?></small>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
