<?php
/**
 * AL REHMAN DRY FRUITS
 * Contact Us Page (contact.php)
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = get_db_connection();

$errors = [];
$success_msg = '';
$form_data = [
    'name' => '',
    'email' => '',
    'phone' => '',
    'message' => ''
];

// Handle contact form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $submitted_token = $_POST['csrf_token'] ?? '';
    if (!verify_csrf_token($submitted_token)) {
        $errors[] = 'Invalid or expired session security token. Please try again.';
    }

    $form_data['name'] = sanitize($_POST['name'] ?? '');
    $form_data['email'] = sanitize($_POST['email'] ?? '');
    $form_data['phone'] = sanitize($_POST['phone'] ?? '');
    $form_data['message'] = sanitize($_POST['message'] ?? '');

    // Validation
    if (empty($form_data['name'])) {
        $errors[] = 'Please enter your full name.';
    }
    if (empty($form_data['email']) || !filter_var($form_data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please provide a valid email address.';
    }
    if (empty($form_data['message'])) {
        $errors[] = 'Please enter your message or inquiry.';
    } elseif (mb_strlen($form_data['message']) < 10) {
        $errors[] = 'Your message must be at least 10 characters long.';
    }

    // Insert into MySQL contact_messages table if no errors
    if (empty($errors)) {
        try {
            $stmt = $pdo->prepare("
                INSERT INTO contact_messages (name, email, phone, message, status, created_at)
                VALUES (:name, :email, :phone, :message, 'unread', NOW())
            ");
            $stmt->execute([
                ':name' => $form_data['name'],
                ':email' => $form_data['email'],
                ':phone' => $form_data['phone'],
                ':message' => $form_data['message']
            ]);

            set_flash_message('success', 'Thank you! Your message has been received. The AL REHMAN DRY FRUITS team will get back to you shortly.');
            // Reset form fields
            $form_data = ['name' => '', 'email' => '', 'phone' => '', 'message' => ''];
            header("Location: contact.php");
            exit();
        } catch (PDOException $e) {
            error_log("Contact message insertion error: " . $e->getMessage());
            $errors[] = 'An unexpected error occurred while saving your message. Please try again later.';
        }
    }
}

$page_title = 'Contact Us | Inquiries & Customer Support';
include __DIR__ . '/includes/header.php';
?>

<!-- Page Header -->
<div class="page-header py-5 bg-brand-primary text-light">
    <div class="container text-center py-2">
        <span class="badge bg-gold text-dark text-uppercase px-3 py-1 mb-2">Get In Touch</span>
        <h1 class="display-5 font-heading text-white fw-bold mb-2">Contact AL REHMAN DRY FRUITS</h1>
        <p class="lead text-light-muted max-w-700 mx-auto mb-0">
            Have questions about dry fruit varieties, wholesale inquiries, or custom orders? Reach out to our team.
        </p>
    </div>
</div>

<div class="container my-5">
    <?php render_flash_message(); ?>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger alert-dismissible fade show shadow-sm mb-4" role="alert">
            <h6 class="alert-heading fw-bold mb-1"><i class="fa-solid fa-triangle-exclamation me-1"></i> Please correct the following errors:</h6>
            <ul class="mb-0 small ps-3">
                <?php foreach ($errors as $error): ?>
                    <li><?= e($error) ?></li>
                <?php endforeach; ?>
            </ul>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    <?php endif; ?>

    <div class="row g-5">
        <!-- Contact Form Column -->
        <div class="col-lg-7">
            <div class="card p-4 p-md-5 border-0 shadow-sm bg-white rounded-4">
                <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Message Us</span>
                <h3 class="font-heading mb-3">Send an Inquiry</h3>
                <p class="text-muted small mb-4">
                    Fill out the form below and all messages are stored directly in our management database for prompt review.
                </p>

                <form method="POST" action="contact.php" novalidate>
                    <?= csrf_field() ?>

                    <div class="mb-3">
                        <label for="name" class="form-label fw-semibold small">Full Name <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" id="name" name="name" placeholder="e.g. Muhammad Ali" value="<?= e($form_data['name']) ?>" required>
                    </div>

                    <div class="row g-3 mb-3">
                        <div class="col-md-6">
                            <label for="email" class="form-label fw-semibold small">Email Address <span class="text-danger">*</span></label>
                            <input type="email" class="form-control" id="email" name="email" placeholder="e.g. yourname@gmail.com" value="<?= e($form_data['email']) ?>" required>
                        </div>
                        <div class="col-md-6">
                            <label for="phone" class="form-label fw-semibold small">Phone / Mobile (Optional)</label>
                            <input type="tel" class="form-control" id="phone" name="phone" placeholder="e.g. 0321-2907361" value="<?= e($form_data['phone']) ?>">
                        </div>
                    </div>

                    <div class="mb-4">
                        <label for="message" class="form-label fw-semibold small">Message or Inquiry <span class="text-danger">*</span></label>
                        <textarea class="form-control" id="message" name="message" rows="5" placeholder="Please specify dry fruit requirements, quantity questions, or general feedback..." required><?= e($form_data['message']) ?></textarea>
                    </div>

                    <button type="submit" class="btn btn-brand-primary btn-lg w-100 d-inline-flex align-items-center justify-content-center gap-2">
                        <i class="fa-solid fa-paper-plane"></i> Send Message
                    </button>
                </form>
            </div>
        </div>

        <!-- Contact Information Column -->
        <div class="col-lg-5">
            <div class="card p-4 p-md-5 border-0 shadow-sm bg-white rounded-4 h-100">
                <span class="text-gold text-uppercase fw-bold small letter-spacing-2">Store Information</span>
                <h3 class="font-heading mb-4">Direct Details</h3>

                <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="brand-badge flex-shrink-0">
                        <i class="fa-solid fa-location-dot"></i>
                    </div>
                    <div>
                        <h6 class="font-heading mb-1">Store Location</h6>
                        <p class="text-muted small mb-0">
                            AL REHMAN DRY FRUITS Wholesale & Retail Outlet<br>
                            Main Market / Commercial Center, Pakistan
                        </p>
                    </div>
                </div>

                <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="brand-badge flex-shrink-0">
                        <i class="fa-solid fa-user-tie"></i>
                    </div>
                    <div>
                        <h6 class="font-heading mb-1">Support Representative</h6>
                        <p class="text-muted small mb-0">
                            Jalil Rehman<br>
                            Customer Support & Relations
                        </p>
                    </div>
                </div>

                <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="brand-badge flex-shrink-0">
                        <i class="fa-solid fa-phone"></i>
                    </div>
                    <div>
                        <h6 class="font-heading mb-1">Phone & WhatsApp</h6>
                        <p class="text-muted small mb-0">
                            <a href="tel:03212907361" class="text-decoration-none text-dark fw-bold">0321-2907361</a>
                        </p>
                    </div>
                </div>

                <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="brand-badge flex-shrink-0">
                        <i class="fa-solid fa-envelope"></i>
                    </div>
                    <div>
                        <h6 class="font-heading mb-1">Email Inquiries</h6>
                        <p class="text-muted small mb-0">
                            <a href="mailto:jalilrbaloch73@gmail.com" class="text-decoration-none text-dark fw-bold">jalilrbaloch73@gmail.com</a>
                        </p>
                    </div>
                </div>

                <div class="d-flex align-items-start gap-3 mb-4">
                    <div class="brand-badge flex-shrink-0">
                        <i class="fa-solid fa-clock"></i>
                    </div>
                    <div>
                        <h6 class="font-heading mb-1">Business Hours</h6>
                        <p class="text-muted small mb-0">
                            Monday - Saturday: 9:00 AM - 9:00 PM<br>
                            Sunday: Closed
                        </p>
                    </div>
                </div>

                <div class="mt-auto p-3 bg-warm-light rounded-3 border">
                    <h6 class="font-heading text-brand-primary mb-1"><i class="fa-solid fa-circle-info text-gold me-2"></i>Bulk & Wholesale Orders</h6>
                    <p class="text-muted small mb-0">
                        For wholesale crates, custom gift baskets, and festive hampers, kindly send an inquiry or mention quantities in the form.
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
