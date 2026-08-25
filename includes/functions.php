<?php
/**
 * AL REHMAN DRY FRUITS
 * Common Helper Functions & Utilities
 */

// Start session if not already active
if (session_status() === PHP_SESSION_NONE) {
    // Secure cookie settings
    ini_set('session.cookie_httponly', 1);
    ini_set('session.use_only_cookies', 1);
    session_start();
}

/**
 * Escape string for secure HTML output (XSS Prevention)
 *
 * @param mixed $string
 * @return string
 */
function e($string): string {
    return htmlspecialchars((string)$string, ENT_QUOTES, 'UTF-8');
}

/**
 * Sanitize and trim standard string input
 *
 * @param mixed $data
 * @return string
 */
function sanitize($data): string {
    if (is_null($data)) return '';
    return trim(strip_tags((string)$data));
}

/**
 * Generate or retrieve CSRF token
 *
 * @return string
 */
function csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Output hidden CSRF input field
 *
 * @return string
 */
function csrf_field(): string {
    return '<input type="hidden" name="csrf_token" value="' . e(csrf_token()) . '">';
}

/**
 * Verify submitted CSRF token
 *
 * @param string|null $token
 * @return bool
 */
function verify_csrf_token(?string $token): bool {
    if (empty($token) || empty($_SESSION['csrf_token'])) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * Format monetary amount with currency symbol
 *
 * @param float|int|string $amount
 * @return string
 */
function format_currency($amount): string {
    $val = (float)$amount;
    return (defined('CURRENCY_SYMBOL') ? CURRENCY_SYMBOL : 'Rs.') . ' ' . number_format($val, 2);
}

/**
 * Set flash alert message for user feedback
 *
 * @param string $type ('success', 'danger', 'warning', 'info')
 * @param string $message
 */
function set_flash_message(string $type, string $message): void {
    $_SESSION['flash_message'] = [
        'type' => $type,
        'text' => $message
    ];
}

/**
 * Retrieve and clear flash alert message
 *
 * @return array|null
 */
function get_flash_message(): ?array {
    if (isset($_SESSION['flash_message'])) {
        $flash = $_SESSION['flash_message'];
        unset($_SESSION['flash_message']);
        return $flash;
    }
    return null;
}

/**
 * Render flash alert banner if one exists
 *
 * @return void
 */
function render_flash_message(): void {
    $flash = get_flash_message();
    if ($flash) {
        $type = e($flash['type']);
        $text = e($flash['text']);
        echo '<div class="alert alert-' . $type . ' alert-dismissible fade show shadow-sm my-3" role="alert">';
        echo $text;
        echo '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
        echo '</div>';
    }
}

/**
 * Count total units currently in shopping cart
 *
 * @return int
 */
function get_cart_count(): int {
    if (empty($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        return 0;
    }
    $count = 0;
    foreach ($_SESSION['cart'] as $item) {
        $count += (int)($item['quantity'] ?? 0);
    }
    return $count;
}

/**
 * Calculate total price of current shopping cart items
 *
 * @return float
 */
function get_cart_total(): float {
    if (empty($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        return 0.0;
    }
    $total = 0.0;
    foreach ($_SESSION['cart'] as $item) {
        $qty = (int)($item['quantity'] ?? 0);
        $price = (float)($item['price'] ?? 0);
        $total += ($qty * $price);
    }
    return $total;
}

/**
 * Validate and securely upload an image file
 *
 * @param array $file $_FILES array element
 * @param string $target_directory Absolute or relative directory path
 * @param array $allowed_extensions Whitelisted extensions
 * @param int $max_size_mb Maximum allowable size in megabytes
 * @return array ['success' => bool, 'filename' => string|null, 'error' => string|null]
 */
function validate_and_upload_image(array $file, string $target_directory, array $allowed_extensions = ['jpg', 'jpeg', 'png', 'webp'], int $max_size_mb = 3): array {
    if (!isset($file['error']) || is_array($file['error'])) {
        return ['success' => false, 'filename' => null, 'error' => 'Invalid upload parameters.'];
    }

    // Check PHP upload error codes
    if ($file['error'] !== UPLOAD_ERR_OK) {
        switch ($file['error']) {
            case UPLOAD_ERR_INI_SIZE:
            case UPLOAD_ERR_FORM_SIZE:
                return ['success' => false, 'filename' => null, 'error' => "File exceeds maximum size limit ({$max_size_mb}MB)."];
            case UPLOAD_ERR_NO_FILE:
                return ['success' => false, 'filename' => null, 'error' => 'No image file was provided.'];
            default:
                return ['success' => false, 'filename' => null, 'error' => 'Failed to upload image.'];
        }
    }

    // Validate size
    $max_bytes = $max_size_mb * 1024 * 1024;
    if ($file['size'] > $max_bytes) {
        return ['success' => false, 'filename' => null, 'error' => "Image size cannot exceed {$max_size_mb}MB."];
    }

    // Validate extension
    $original_name = $file['name'];
    $extension = strtolower(pathinfo($original_name, PATHINFO_EXTENSION));
    if (!in_array($extension, $allowed_extensions, true)) {
        return ['success' => false, 'filename' => null, 'error' => 'Invalid image format. Allowed: ' . implode(', ', $allowed_extensions)];
    }

    // Validate MIME type
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime_type = $finfo->file($file['tmp_name']);
    $allowed_mimes = [
        'jpg'  => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png'  => 'image/png',
        'webp' => 'image/webp'
    ];

    if (!in_array($mime_type, $allowed_mimes, true)) {
        return ['success' => false, 'filename' => null, 'error' => 'Invalid file content: MIME type verification failed.'];
    }

    // Ensure target directory exists
    if (!is_dir($target_directory)) {
        if (!mkdir($target_directory, 0755, true) && !is_dir($target_directory)) {
            return ['success' => false, 'filename' => null, 'error' => 'Could not prepare upload directory on server.'];
        }
    }

    // Generate safe, unique, cryptographically random filename
    $new_filename = bin2hex(random_bytes(16)) . '.' . $extension;
    $destination = rtrim($target_directory, '/\\') . DIRECTORY_SEPARATOR . $new_filename;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        return ['success' => false, 'filename' => null, 'error' => 'Could not save uploaded image to server storage.'];
    }

    return ['success' => true, 'filename' => $new_filename, 'error' => null];
}

/**
 * Delete a file safely if it exists
 *
 * @param string $filepath
 * @return bool
 */
function delete_uploaded_file(string $filepath): bool {
    if (file_exists($filepath) && is_file($filepath)) {
        return @unlink($filepath);
    }
    return false;
}

/**
 * Check if the current page matches the given page name for navigation styling
 *
 * @param string $page
 * @return string ('active' or '')
 */
function is_active_page(string $page): string {
    $current = basename($_SERVER['PHP_SELF'] ?? '');
    return ($current === $page) ? 'active' : '';
}

/**
 * Return resolved image path for a product with reliable SVG fallback
 *
 * @param string|null $filename
 * @param string $alt_text
 * @return string
 */
function get_product_image_src(?string $filename, string $alt_text = 'Dry Fruit'): string {
    if (!empty($filename)) {
        // Direct web URL or data URI
        if (str_starts_with($filename, 'http://') || str_starts_with($filename, 'https://') || str_starts_with($filename, 'data:')) {
            return $filename;
        }

        // Check relative from current execution context or web root
        $paths_to_check = [
            __DIR__ . '/../uploads/products/' . $filename,
            'uploads/products/' . $filename,
            '../uploads/products/' . $filename,
            __DIR__ . '/../src/assets/images/' . $filename,
            'src/assets/images/' . $filename,
            '../src/assets/images/' . $filename
        ];
        foreach ($paths_to_check as $path) {
            if (file_exists($path) && is_file($path)) {
                $in_admin = strpos($_SERVER['PHP_SELF'] ?? '', '/admin/') !== false;
                if (strpos($path, 'src/assets/images') !== false) {
                    return ($in_admin ? '../' : '') . 'src/assets/images/' . rawurlencode($filename);
                }
                return ($in_admin ? '../' : '') . 'uploads/products/' . rawurlencode($filename);
            }
        }
    }

    // High quality inline SVG placeholder featuring dry fruits theme
    $label = !empty($alt_text) ? htmlspecialchars(mb_substr($alt_text, 0, 24), ENT_QUOTES) : 'AL REHMAN';
    $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">'
         . '<rect width="100%" height="100%" fill="#2b1810"/>'
         . '<circle cx="200" cy="130" r="65" fill="#3d2317" stroke="#c69c57" stroke-width="2"/>'
         . '<path d="M200,90 C225,90 235,115 235,135 C235,160 215,175 200,175 C185,175 165,160 165,135 C165,115 175,90 200,90 Z" fill="#c69c57" opacity="0.85"/>'
         . '<path d="M200,95 L200,170" stroke="#2b1810" stroke-width="2"/>'
         . '<text x="200" y="235" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#faf7f0" text-anchor="middle">' . $label . '</text>'
         . '<text x="200" y="258" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#c69c57" letter-spacing="2" text-anchor="middle">AL REHMAN DRY FRUITS</text>'
         . '</svg>';
    return 'data:image/svg+xml;utf8,' . rawurlencode($svg);
}

/**
 * Return resolved image path for a gallery item with reliable SVG fallback
 *
 * @param string|null $filename
 * @param string $title
 * @return string
 */
function get_gallery_image_src(?string $filename, string $title = 'Gallery Showcase'): string {
    if (!empty($filename)) {
        // Direct web URL or data URI
        if (str_starts_with($filename, 'http://') || str_starts_with($filename, 'https://') || str_starts_with($filename, 'data:')) {
            return $filename;
        }

        $paths_to_check = [
            __DIR__ . '/../uploads/gallery/' . $filename,
            'uploads/gallery/' . $filename,
            '../uploads/gallery/' . $filename,
            __DIR__ . '/../src/assets/images/' . $filename,
            'src/assets/images/' . $filename,
            '../src/assets/images/' . $filename
        ];
        foreach ($paths_to_check as $path) {
            if (file_exists($path) && is_file($path)) {
                $in_admin = strpos($_SERVER['PHP_SELF'] ?? '', '/admin/') !== false;
                if (strpos($path, 'src/assets/images') !== false) {
                    return ($in_admin ? '../' : '') . 'src/assets/images/' . rawurlencode($filename);
                }
                return ($in_admin ? '../' : '') . 'uploads/gallery/' . rawurlencode($filename);
            }
        }
    }

    $label = !empty($title) ? htmlspecialchars(mb_substr($title, 0, 26), ENT_QUOTES) : 'Premium Dry Fruits';
    $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 350" width="500" height="350">'
         . '<rect width="100%" height="100%" fill="#1a3826"/>'
         . '<circle cx="250" cy="150" r="75" fill="#254d35" stroke="#c69c57" stroke-width="2"/>'
         . '<path d="M250,105 C280,105 295,135 295,155 C295,185 270,200 250,200 C230,200 205,185 205,155 C205,135 220,105 250,105 Z" fill="#c69c57" opacity="0.9"/>'
         . '<text x="250" y="270" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#ffffff" text-anchor="middle">' . $label . '</text>'
         . '<text x="250" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#c69c57" letter-spacing="2" text-anchor="middle">AL REHMAN DRY FRUITS</text>'
         . '</svg>';
    return 'data:image/svg+xml;utf8,' . rawurlencode($svg);
}

