<?php
/**
 * AL REHMAN DRY FRUITS
 * Shared Public Footer Component
 */
?>
</main>

<!-- Public Footer -->
<footer class="footer bg-brand-dark text-light pt-5 pb-3 mt-auto">
    <div class="container">
        <div class="row g-4 mb-4">
            <!-- Brand & Mission Column -->
            <div class="col-lg-4 col-md-6">
                <div class="d-flex align-items-center gap-2 mb-3">
                    <span class="brand-badge"><i class="fa-solid fa-seedling"></i></span>
                    <span class="brand-title text-white"><?= SITE_NAME ?></span>
                </div>
                <p class="text-light-muted small leading-relaxed pe-lg-3">
                    <?= SITE_NAME ?> is dedicated to bringing you the highest quality, hand-sorted dry fruits, nuts, dates, and healthy snacks directly to your doorstep with guaranteed freshness and rich authentic taste.
                </p>
                <div class="d-flex gap-3 text-gold">
                    <span><i class="fa-solid fa-award me-1"></i> 100% Pure</span>
                    <span><i class="fa-solid fa-shield-heart me-1"></i> Hygienically Packed</span>
                </div>
            </div>

            <!-- Quick Links -->
            <div class="col-lg-2 col-md-6 col-6">
                <h6 class="footer-heading text-gold text-uppercase mb-3">Quick Links</h6>
                <ul class="list-unstyled footer-links small">
                    <li class="mb-2"><a href="index.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>Home</a></li>
                    <li class="mb-2"><a href="about.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>About Us</a></li>
                    <li class="mb-2"><a href="products.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>Shop Dry Fruits</a></li>
                    <li class="mb-2"><a href="gallery.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>Gallery</a></li>
                    <li class="mb-2"><a href="contact.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>Contact Us</a></li>
                    <li class="mb-2"><a href="my-account.php"><i class="fa-solid fa-chevron-right me-2 text-gold-muted"></i>Customer Account</a></li>
                </ul>
            </div>

            <!-- Categories -->
            <div class="col-lg-3 col-md-6 col-6">
                <h6 class="footer-heading text-gold text-uppercase mb-3">Categories</h6>
                <ul class="list-unstyled footer-links small">
                    <li class="mb-2"><a href="products.php?category=1"><i class="fa-solid fa-seedling me-2 text-gold-muted"></i>Almonds (Badam)</a></li>
                    <li class="mb-2"><a href="products.php?category=2"><i class="fa-solid fa-seedling me-2 text-gold-muted"></i>Pistachios (Pista)</a></li>
                    <li class="mb-2"><a href="products.php?category=3"><i class="fa-solid fa-seedling me-2 text-gold-muted"></i>Cashews (Kaju)</a></li>
                    <li class="mb-2"><a href="products.php?category=4"><i class="fa-solid fa-seedling me-2 text-gold-muted"></i>Walnuts (Akhrot)</a></li>
                    <li class="mb-2"><a href="products.php?category=5"><i class="fa-solid fa-seedling me-2 text-gold-muted"></i>Dates (Khajoor)</a></li>
                </ul>
            </div>

            <!-- Contact & Store Information -->
            <div class="col-lg-3 col-md-6">
                <h6 class="footer-heading text-gold text-uppercase mb-3">Store Contact</h6>
                <ul class="list-unstyled footer-contact-info small text-light-muted">
                    <li class="d-flex align-items-start gap-2 mb-2">
                        <i class="fa-solid fa-location-dot mt-1 text-gold"></i>
                        <span>Main Wholesale Market, Karachi & Quetta Dispatch Hub, Pakistan</span>
                    </li>
                    <li class="d-flex align-items-center gap-2 mb-2">
                        <i class="fa-solid fa-phone text-gold"></i>
                        <a href="tel:03212907361" class="text-light-muted text-decoration-none">0321-2907361</a>
                    </li>
                    <li class="d-flex align-items-center gap-2 mb-2">
                        <i class="fa-solid fa-envelope text-gold"></i>
                        <a href="mailto:jalilrbaloch73@gmail.com" class="text-light-muted text-decoration-none">jalilrbaloch73@gmail.com</a>
                    </li>
                    <li class="d-flex align-items-center gap-2">
                        <i class="fa-solid fa-clock text-gold"></i>
                        <span>Mon - Sat: 9:00 AM - 9:00 PM</span>
                    </li>
                </ul>
            </div>
        </div>

        <hr class="border-secondary my-4">

        <!-- Copyright Bar -->
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center small text-light-muted gap-2">
            <div>
                &copy; <?= date('Y') ?> <strong><?= SITE_NAME ?></strong>. All Rights Reserved.
            </div>
            <div>
                <span>Natural Orchard Harvests & Fresh Direct Nationwide Dispatch</span>
            </div>
        </div>
    </div>
</footer>

<!-- Bootstrap 5 Bundle with Popper -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>

<!-- Custom Storefront JavaScript -->
<script src="assets/js/main.js"></script>
</body>
</html>
