<?php
/**
 * AL REHMAN DRY FRUITS
 * Customer Registration Page
 */

require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/config/database.php';

// If already logged in, redirect to my-account.php
if (is_customer_logged_in()) {
    header("Location: my-account.php");
    exit();
}

$page_title = "Register Account - AL REHMAN DRY FRUITS";
$error_message = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? '')) {
        $error_message = "Security token mismatch. Please reload the page and try again.";
    } else {
        $full_name = sanitize($_POST['full_name'] ?? '');
        $email = sanitize($_POST['email'] ?? '');
        $phone = sanitize($_POST['phone'] ?? '');
        $address = sanitize($_POST['address'] ?? '');
        $city = sanitize($_POST['city'] ?? 'Karachi');
        $password = $_POST['password'] ?? '';
        $confirm_password = $_POST['confirm_password'] ?? '';

        $register_result = customer_register(
            $full_name,
            $email,
            $password,
            $confirm_password,
            $phone,
            $address,
            $city
        );

        if ($register_result['success']) {
            set_flash_message('success', 'Your customer account has been created successfully! Welcome to AL REHMAN DRY FRUITS.');
            header("Location: my-account.php");
            exit();
        } else {
            $error_message = $register_result['error'];
        }
    }
}

require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="container py-5">
    <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
            <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
                <!-- Header Banner -->
                <div class="bg-brand-dark text-white p-4 text-center">
                    <div class="d-inline-flex align-items-center justify-content-center bg-brand-green text-dark rounded-3 p-2 mb-2">
                        <i class="fa-solid fa-user-plus text-dark fs-4"></i>
                    </div>
                    <h4 class="font-serif fw-bold text-white mb-1">Create Customer Account</h4>
                    <p class="text-light-muted small mb-0">Join AL REHMAN for fast nationwide checkout & order tracking</p>
                </div>

                <div class="card-body p-4 p-sm-5 bg-white">
                    <?php if ($error_message): ?>
                        <div class="alert alert-danger rounded-3 small d-flex align-items-center gap-2 mb-4" role="alert">
                            <i class="fa-solid fa-circle-exclamation flex-shrink-0"></i>
                            <div><?= e($error_message) ?></div>
                        </div>
                    <?php endif; ?>

                    <form method="POST" action="register.php" class="needs-validation">
                        <?= csrf_field() ?>

                        <div class="mb-3">
                            <label for="full_name" class="form-label fw-bold small text-brand-dark">Full Name <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0"><i class="fa-solid fa-user text-muted"></i></span>
                                <input type="text" name="full_name" id="full_name" class="form-control bg-light border-start-0" placeholder="e.g. Jalil Rehman" value="<?= e($_POST['full_name'] ?? '') ?>" required autofocus>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label for="email" class="form-label fw-bold small text-brand-dark">Email Address <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0"><i class="fa-solid fa-envelope text-muted"></i></span>
                                <input type="email" name="email" id="email" class="form-control bg-light border-start-0" placeholder="e.g. yourname@gmail.com" value="<?= e($_POST['email'] ?? '') ?>" required>
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-sm-6">
                                <label for="phone" class="form-label fw-bold small text-brand-dark">Phone (WhatsApp)</label>
                                <div class="input-group">
                                    <span class="input-group-text bg-light border-end-0"><i class="fa-solid fa-phone text-muted"></i></span>
                                    <input type="tel" name="phone" id="phone" class="form-control bg-light border-start-0" placeholder="0321-2907361" value="<?= e($_POST['phone'] ?? '') ?>">
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <label for="city" class="form-label fw-bold small text-brand-dark">City</label>
                                <select name="city" id="city" class="form-select bg-light">
                                    <option value="Karachi" <?= (($_POST['city'] ?? '') === 'Karachi') ? 'selected' : '' ?>>Karachi</option>
                                    <option value="Lahore" <?= (($_POST['city'] ?? '') === 'Lahore') ? 'selected' : '' ?>>Lahore</option>
                                    <option value="Islamabad" <?= (($_POST['city'] ?? '') === 'Islamabad') ? 'selected' : '' ?>>Islamabad</option>
                                    <option value="Rawalpindi" <?= (($_POST['city'] ?? '') === 'Rawalpindi') ? 'selected' : '' ?>>Rawalpindi</option>
                                    <option value="Peshawar" <?= (($_POST['city'] ?? '') === 'Peshawar') ? 'selected' : '' ?>>Peshawar</option>
                                    <option value="Quetta" <?= (($_POST['city'] ?? '') === 'Quetta') ? 'selected' : '' ?>>Quetta</option>
                                    <option value="Multan" <?= (($_POST['city'] ?? '') === 'Multan') ? 'selected' : '' ?>>Multan</option>
                                    <option value="Faisalabad" <?= (($_POST['city'] ?? '') === 'Faisalabad') ? 'selected' : '' ?>>Faisalabad</option>
                                    <option value="Other City" <?= (($_POST['city'] ?? '') === 'Other City') ? 'selected' : '' ?>>Other City</option>
                                </select>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label for="address" class="form-label fw-bold small text-brand-dark">Default Delivery Street Address</label>
                            <textarea name="address" id="address" rows="2" class="form-control bg-light" placeholder="House #, Street name, Area details"><?= e($_POST['address'] ?? '') ?></textarea>
                        </div>

                        <div class="row g-3 mb-4">
                            <div class="col-sm-6">
                                <label for="password" class="form-label fw-bold small text-brand-dark">Password <span class="text-danger">*</span></label>
                                <input type="password" name="password" id="password" class="form-control bg-light" placeholder="Min 6 chars" required>
                            </div>
                            <div class="col-sm-6">
                                <label for="confirm_password" class="form-label fw-bold small text-brand-dark">Confirm Password <span class="text-danger">*</span></label>
                                <input type="password" name="confirm_password" id="confirm_password" class="form-control bg-light" placeholder="Re-enter password" required>
                            </div>
                        </div>

                        <button type="submit" class="btn btn-brand-green text-dark fw-bold w-100 py-2.5 rounded-3 shadow-sm mb-3">
                            Complete Registration <i class="fa-solid fa-check-circle ms-2"></i>
                        </button>
                    </form>

                    <div class="text-center pt-3 border-top">
                        <p class="small text-muted mb-0">
                            Already have an account? 
                            <a href="login.php" class="fw-bold text-brand-dark text-decoration-none">Sign In here</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
