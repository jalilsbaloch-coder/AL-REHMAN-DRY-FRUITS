<?php
/**
 * AL REHMAN DRY FRUITS
 * About Us Page (about.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$page_title = 'About Us | Quality Commitment & Heritage';
include __DIR__ . '/includes/header.php';
?>

<!-- Page Header -->
<div class="page-header py-5 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <span class="badge bg-gold text-dark text-uppercase px-3 py-1 mb-2">Our Story & Standards</span>
        <h1 class="display-5 font-heading text-white fw-bold mb-2">About AL REHMAN DRY FRUITS</h1>
        <p class="lead text-light-muted max-w-700 mx-auto mb-0">
            Committed to providing wholesome, pure, and premium quality dry fruits with an uncompromising focus on freshness and customer trust.
        </p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <!-- Introduction Section -->
    <div class="row align-items-center g-5 mb-5">
        <div class="col-lg-6">
            <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Who We Are</span>
            <h2 class="font-heading display-6 mb-3">Authentic Natural Dry Fruits for Healthy Lifestyles</h2>
            <p class="text-muted leading-relaxed mb-3">
                <strong>AL REHMAN DRY FRUITS</strong> is a specialized dry fruit enterprise focusing on the finest selection of tree nuts, dried fruits, and wholesome seeds. We believe that wholesome nutrition starts with authentic produce sourced responsibly and delivered with freshness intact.
            </p>
            <p class="text-muted leading-relaxed mb-4">
                Whether you are looking for nutrient-dense Californian almonds, roasted pistachios, golden raisins, organic walnuts, or premium date varieties, our mission is to ensure every customer receives consistent quality and natural flavor in every order.
            </p>
            <div class="row g-3">
                <div class="col-sm-6">
                    <div class="d-flex align-items-center gap-3 p-3 rounded bg-white border">
                        <div class="feature-icon-sm text-gold">
                            <i class="fa-solid fa-seedling fa-lg"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 font-heading">100% Natural</h6>
                            <small class="text-muted">No artificial additives</small>
                        </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="d-flex align-items-center gap-3 p-3 rounded bg-white border">
                        <div class="feature-icon-sm text-gold">
                            <i class="fa-solid fa-box-tissue fa-lg"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 font-heading">Airtight Pack</h6>
                            <small class="text-muted">Preserved crispness</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-lg-6">
            <div class="about-card p-4 p-md-5 rounded-4 shadow-sm bg-white border text-center">
                <div class="brand-badge mx-auto mb-3">
                    <i class="fa-solid fa-seedling fa-xl"></i>
                </div>
                <h3 class="font-heading mb-2">AL REHMAN DRY FRUITS</h3>
                <p class="text-muted small mb-4">A Commitment to Wholesome Living</p>
                <div class="p-3 bg-warm-light rounded-3 text-start border mb-3">
                    <h6 class="font-heading text-brand-primary mb-1"><i class="fa-solid fa-circle-check text-gold me-2"></i>Careful Hand-Sorting</h6>
                    <p class="small text-muted mb-0">Our batches are thoroughly cleaned and sorted to remove broken or substandard pieces.</p>
                </div>
                <div class="p-3 bg-warm-light rounded-3 text-start border mb-3">
                    <h6 class="font-heading text-brand-primary mb-1"><i class="fa-solid fa-circle-check text-gold me-2"></i>Natural Freshness Guaranteed</h6>
                    <p class="small text-muted mb-0">Packed in moisture-resistant packaging to retain the natural oils and crispness of nuts.</p>
                </div>
                <div class="p-3 bg-warm-light rounded-3 text-start border">
                    <h6 class="font-heading text-brand-primary mb-1"><i class="fa-solid fa-circle-check text-gold me-2"></i>Direct Customer Support</h6>
                    <p class="small text-muted mb-0">Personalized customer service for retail packages and custom gift arrangements.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Core Brand Values -->
    <div class="my-5 py-4 border-top border-bottom">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Core Principles</span>
            <h2 class="font-heading display-6 mb-2">Our Guiding Brand Values</h2>
            <p class="text-muted">The standards that guide our sourcing, packaging, and service.</p>
        </div>

        <div class="row g-4 text-center">
            <div class="col-md-4">
                <div class="p-4 bg-white rounded-3 h-100 border">
                    <div class="brand-value-icon mb-3 mx-auto text-gold">
                        <i class="fa-solid fa-award fa-2x"></i>
                    </div>
                    <h4 class="font-heading mb-2">Purity & Quality</h4>
                    <p class="text-muted small mb-0">
                        We prioritize procuring fresh seasonal harvests directly from trusted growers and reputable wholesale markets.
                    </p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="p-4 bg-white rounded-3 h-100 border">
                    <div class="brand-value-icon mb-3 mx-auto text-gold">
                        <i class="fa-solid fa-scale-balanced fa-2x"></i>
                    </div>
                    <h4 class="font-heading mb-2">Honesty & Transparency</h4>
                    <p class="text-muted small mb-0">
                        Accurate weights, transparent pricing, and clear descriptions ensure our customers know exactly what they are receiving.
                    </p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="p-4 bg-white rounded-3 h-100 border">
                    <div class="brand-value-icon mb-3 mx-auto text-gold">
                        <i class="fa-solid fa-heart-pulse fa-2x"></i>
                    </div>
                    <h4 class="font-heading mb-2">Wellness & Health</h4>
                    <p class="text-muted small mb-0">
                        We promote healthy snacking habits by making high-grade dried fruits and nuts easily accessible.
                    </p>
                </div>
            </div>
        </div>
    </div>

    <!-- Call to action -->
    <div class="p-5 rounded-4 bg-brand-primary text-light text-center">
        <h3 class="font-heading text-white mb-2">Ready to Experience Fresh Quality?</h3>
        <p class="text-light-muted mb-4 max-w-700 mx-auto">
            Browse our full catalog of premium almonds, pistachios, cashews, walnuts, dates, and mixed varieties.
        </p>
        <div class="d-flex justify-content-center gap-3">
            <a href="products.php" class="btn btn-brand-gold px-4">
                <i class="fa-solid fa-bag-shopping me-2"></i> Explore Shop
            </a>
            <a href="contact.php" class="btn btn-outline-brand-light px-4">
                <i class="fa-solid fa-envelope me-2"></i> Contact Team
            </a>
        </div>
    </div>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
