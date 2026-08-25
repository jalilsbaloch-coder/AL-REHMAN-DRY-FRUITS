<?php
/**
 * AL REHMAN DRY FRUITS
 * Customer Authentication & Session Management Module
 */

require_once __DIR__ . '/functions.php';
require_once __DIR__ . '/../config/database.php';

/**
 * Check if a customer is currently authenticated
 *
 * @return bool
 */
function is_customer_logged_in(): bool {
    return !empty($_SESSION['customer_id']) && !empty($_SESSION['customer_email']);
}

/**
 * Retrieve the current logged-in customer's details
 *
 * @param PDO|null $pdo
 * @return array|null
 */
function get_logged_in_customer(?PDO $pdo = null): ?array {
    if (!is_customer_logged_in()) {
        return null;
    }
    
    if ($pdo === null) {
        $pdo = get_db_connection();
    }
    
    $stmt = $pdo->prepare("SELECT id, full_name, email, phone, address, city, created_at FROM customers WHERE id = :id LIMIT 1");
    $stmt->execute([':id' => (int)$_SESSION['customer_id']]);
    $customer = $stmt->fetch();
    return $customer ?: null;
}

/**
 * Enforce customer login on protected customer routes (e.g. my-account.php)
 *
 * @param string $login_path
 * @return void
 */
function require_customer_login(string $login_path = 'login.php'): void {
    if (!is_customer_logged_in()) {
        set_flash_message('warning', 'Please sign in or create an account to view your orders and profile.');
        header("Location: {$login_path}");
        exit();
    }
}

/**
 * Authenticate customer with email and password
 *
 * @param string $email
 * @param string $password
 * @param PDO|null $pdo
 * @return array ['success' => bool, 'customer' => array|null, 'error' => string|null]
 */
function customer_login(string $email, string $password, ?PDO $pdo = null): array {
    if ($pdo === null) {
        $pdo = get_db_connection();
    }

    $email = trim(strtolower($email));
    if (empty($email) || empty($password)) {
        return ['success' => false, 'customer' => null, 'error' => 'Please enter both your email address and password.'];
    }

    $stmt = $pdo->prepare("SELECT id, full_name, email, password, phone, address, city FROM customers WHERE email = :email LIMIT 1");
    $stmt->execute([':email' => $email]);
    $customer = $stmt->fetch();

    if ($customer && password_verify($password, $customer['password'])) {
        // Regenerate session ID to prevent session fixation attacks
        session_regenerate_id(true);

        $_SESSION['customer_id'] = (int)$customer['id'];
        $_SESSION['customer_name'] = $customer['full_name'];
        $_SESSION['customer_email'] = $customer['email'];
        $_SESSION['customer_logged_in_at'] = time();

        return [
            'success' => true,
            'customer' => [
                'id' => (int)$customer['id'],
                'full_name' => $customer['full_name'],
                'email' => $customer['email'],
                'phone' => $customer['phone'],
                'address' => $customer['address'],
                'city' => $customer['city'],
            ],
            'error' => null
        ];
    }

    return ['success' => false, 'customer' => null, 'error' => 'Invalid email or password. Please try again.'];
}

/**
 * Register a new customer
 *
 * @param string $full_name
 * @param string $email
 * @param string $password
 * @param string $confirm_password
 * @param string $phone
 * @param string $address
 * @param string $city
 * @param PDO|null $pdo
 * @return array ['success' => bool, 'customer_id' => int|null, 'error' => string|null]
 */
function customer_register(
    string $full_name,
    string $email,
    string $password,
    string $confirm_password,
    string $phone = '',
    string $address = '',
    string $city = 'Karachi',
    ?PDO $pdo = null
): array {
    if ($pdo === null) {
        $pdo = get_db_connection();
    }

    $full_name = trim($full_name);
    $email = trim(strtolower($email));
    $phone = trim($phone);
    $address = trim($address);
    $city = trim($city);

    if (empty($full_name)) {
        return ['success' => false, 'customer_id' => null, 'error' => 'Please provide your full name.'];
    }

    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['success' => false, 'customer_id' => null, 'error' => 'Please provide a valid email address.'];
    }

    if (strlen($password) < 6) {
        return ['success' => false, 'customer_id' => null, 'error' => 'Password must be at least 6 characters in length.'];
    }

    if ($password !== $confirm_password) {
        return ['success' => false, 'customer_id' => null, 'error' => 'Passwords do not match. Please re-enter.'];
    }

    // Check if email already exists
    $check_stmt = $pdo->prepare("SELECT id FROM customers WHERE email = :email LIMIT 1");
    $check_stmt->execute([':email' => $email]);
    if ($check_stmt->fetch()) {
        return ['success' => false, 'customer_id' => null, 'error' => 'An account with this email address already exists. Please sign in.'];
    }

    $hashed_password = password_hash($password, PASSWORD_BCRYPT);

    $stmt = $pdo->prepare("
        INSERT INTO customers (full_name, email, password, phone, address, city)
        VALUES (:full_name, :email, :password, :phone, :address, :city)
    ");

    $result = $stmt->execute([
        ':full_name' => $full_name,
        ':email' => $email,
        ':password' => $hashed_password,
        ':phone' => $phone ?: null,
        ':address' => $address ?: null,
        ':city' => $city ?: 'Karachi'
    ]);

    if ($result) {
        $customer_id = (int)$pdo->lastInsertId();

        // Auto login
        session_regenerate_id(true);
        $_SESSION['customer_id'] = $customer_id;
        $_SESSION['customer_name'] = $full_name;
        $_SESSION['customer_email'] = $email;
        $_SESSION['customer_logged_in_at'] = time();

        return ['success' => true, 'customer_id' => $customer_id, 'error' => null];
    }

    return ['success' => false, 'customer_id' => null, 'error' => 'Could not register your account. Please try again.'];
}

/**
 * Terminate customer session securely
 *
 * @return void
 */
function customer_logout(): void {
    unset($_SESSION['customer_id']);
    unset($_SESSION['customer_name']);
    unset($_SESSION['customer_email']);
    unset($_SESSION['customer_logged_in_at']);
}
