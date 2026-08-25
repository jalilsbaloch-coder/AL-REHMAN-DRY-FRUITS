<?php
/**
 * AL REHMAN DRY FRUITS
 * Shared Public Navigation Bar Component
 */

require_once __DIR__ . '/functions.php';
require_once __DIR__ . '/auth.php';
$cart_items_count = get_cart_count();
?>
<!-- Top Notice Bar -->
<div class="top-announcement-bar py-1 px-3 text-center text-light small d-none d-md-block">
    <div class="container d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-leaf me-2 text-gold"></i> 100% Pure, Natural & Fresh Quality Dry Fruits</span>
        <span><i class="fa-solid fa-truck-fast me-1 text-gold"></i> Direct Local Delivery Available</span>
    </div>
</div>

<!-- Main Navigation -->
<nav class="navbar navbar-expand-lg navbar-dark bg-brand-primary sticky-top shadow-sm py-2">
    <div class="container">
        <!-- Exact Brand Identity -->
        <a class="navbar-brand d-flex align-items-center gap-2" href="index.php">
            <span class="brand-badge"><i class="fa-solid fa-seedling"></i></span>
            <div class="d-flex flex-column">
                <span class="brand-title"><?= SITE_NAME ?></span>
                <span class="brand-subtitle">PREMIUM DRY FRUITS</span>
            </div>
        </a>

        <!-- Mobile Toggler -->
        <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain" aria-controls="navbarMain" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navigation Links -->
        <div class="collapse navbar-collapse" id="navbarMain">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
                <li class="nav-item">
                    <a class="nav-link <?= is_active_page('index.php') ?>" href="index.php">Home</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= is_active_page('about.php') ?>" href="about.php">About Us</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= is_active_page('products.php') || is_active_page('product-details.php') ?>" href="products.php">Shop Products</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= is_active_page('gallery.php') ?>" href="gallery.php">Gallery</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= is_active_page('contact.php') ?>" href="contact.php">Contact</a>
                </li>
            </ul>

            <!-- Action Buttons: Cart & Customer Login/Account -->
            <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0">
                <a href="cart.php" class="btn btn-brand-cart position-relative d-inline-flex align-items-center gap-2" title="View Cart">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <span class="d-none d-sm-inline">Cart</span>
                    <span id="navCartCount" class="badge rounded-pill bg-gold text-dark"><?= $cart_items_count ?></span>
                </a>
                
                <?php if (is_customer_logged_in()): ?>
                    <a href="my-account.php" class="btn btn-outline-brand-light btn-sm d-inline-flex align-items-center gap-1.5 <?= is_active_page('my-account.php') ?>" title="My Account">
                        <i class="fa-solid fa-user text-gold"></i>
                        <span><?= e(explode(' ', $_SESSION['customer_name'] ?? 'Account')[0]) ?></span>
                    </a>
                <?php else: ?>
                    <a href="login.php" class="btn btn-outline-brand-light btn-sm d-inline-flex align-items-center gap-1.5 <?= is_active_page('login.php') ?>" title="Customer Sign In">
                        <i class="fa-solid fa-user text-gold"></i>
                        <span>Login</span>
                    </a>
                <?php endif; ?>
            </div>
        </div>
    </div>
</nav>
