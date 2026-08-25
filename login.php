<?php
/**
 * AL REHMAN DRY FRUITS
 * Customer Login Page
 */

require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/config/database.php';

// If already logged in, redirect to my-account.php
if (is_customer_logged_in()) {
    header("Location: my-account.php");
    exit();
}

$page_title = "Customer Sign In - AL REHMAN DRY FRUITS";
$error_message = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? '')) {
        $error_message = "Security token mismatch. Please reload the page and try again.";
    } else {
        $email = sanitize($_POST['email'] ?? '');
        $password = $_POST['password'] ?? '';

        $auth_result = customer_login($email, $password);
        if ($auth_result['success']) {
            set_flash_message('success', 'Welcome back! You are now signed in to your account.');
            $redirect_target = !empty($_SESSION['redirect_after_login']) ? $_SESSION['redirect_after_login'] : 'my-account.php';
            unset($_SESSION['redirect_after_login']);
            header("Location: {$redirect_target}");
            exit();
        } else {
            $error_message = $auth_result['error'];
        }
    }
}

require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="container py-5">
    <div class="row justify-content-center">
        <div class="col-md-7 col-lg-5">
            <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
                <!-- Header Banner -->
                <div class="bg-brand-dark text-white p-4 text-center">
                    <div class="d-inline-flex align-items-center justify-content-center bg-brand-green text-dark rounded-3 p-2 mb-2">
                        <i class="fa-solid fa-user text-dark fs-4"></i>
                    </div>
                    <h4 class="font-serif fw-bold text-white mb-1">Customer Sign In</h4>
                    <p class="text-light-muted small mb-0">Access your order history and track your deliveries</p>
                </div>

                <div class="card-body p-4 p-sm-5 bg-white">
                    <?php if ($error_message): ?>
                        <div class="alert alert-danger rounded-3 small d-flex align-items-center gap-2 mb-4" role="alert">
                            <i class="fa-solid fa-circle-exclamation flex-shrink-0"></i>
                            <div><?= e($error_message) ?></div>
                        </div>
                    <?php endif; ?>

                    <?php render_flash_message(); ?>

                    <form method="POST" action="login.php" class="needs-validation">
                        <?= csrf_field() ?>

                        <div class="mb-3">
                            <label for="email" class="form-label fw-bold small text-brand-dark">Email Address <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0"><i class="fa-solid fa-envelope text-muted"></i></span>
                                <input type="email" name="email" id="email" class="form-control bg-light border-start-0" placeholder="yourname@gmail.com" value="<?= e($_POST['email'] ?? '') ?>" required autofocus>
                            </div>
                        </div>

                        <div class="mb-4">
                            <label for="password" class="form-label fw-bold small text-brand-dark">Password <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0"><i class="fa-solid fa-lock text-muted"></i></span>
                                <input type="password" name="password" id="password" class="form-control bg-light border-start-0" placeholder="Enter your password" required>
                            </div>
                        </div>

                        <button type="submit" class="btn btn-brand-green text-dark fw-bold w-100 py-2.5 rounded-3 shadow-sm mb-3">
                            Sign In to Account <i class="fa-solid fa-arrow-right ms-2"></i>
                        </button>
                    </form>

                    <div class="text-center pt-3 border-top">
                        <p class="small text-muted mb-0">
                            Don't have an account yet? 
                            <a href="register.php" class="fw-bold text-brand-dark text-decoration-none">Create an Account</a>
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
