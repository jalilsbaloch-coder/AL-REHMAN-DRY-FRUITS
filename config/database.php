<?php
/**
 * AL REHMAN DRY FRUITS
 * Database Connection & Configuration File
 *
 * Provides a centralized, secure PDO database connection with prepared statement support.
 * Supports MySQL / XAMPP environments with seamless SQLite fallback for portable hosting.
 */

// Prevent direct access if needed
defined('DB_INIT') or define('DB_INIT', true);

// Database Credentials (Configurable for XAMPP / Localhost environments)
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'al_rehman_dry_fruits');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
define('DB_CHARSET', 'utf8mb4');

// Brand & Application Constants
define('SITE_NAME', 'AL REHMAN DRY FRUITS');
define('SITE_TAGLINE', 'Premium & Fresh Natural Dry Fruits');
define('CURRENCY_SYMBOL', 'Rs.');
define('ADMIN_EMAIL_DEFAULT', 'admin@alrehman.com');

/**
 * Returns a singleton PDO instance with secure defaults.
 *
 * @return PDO
 */
function get_db_connection(): PDO {
    static $pdo = null;

    if ($pdo === null) {
        // 1. Attempt MySQL connection first
        $mysql_dsn = "mysql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
        $mysql_options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false
        ];

        try {
            $pdo = new PDO($mysql_dsn, DB_USER, DB_PASS, $mysql_options);
        } catch (PDOException $e) {
            // 2. If MySQL is unavailable, fall back to SQLite for standalone compatibility
            $sqlite_dir = __DIR__ . '/../database';
            if (!is_dir($sqlite_dir)) {
                @mkdir($sqlite_dir, 0755, true);
            }
            $sqlite_file = $sqlite_dir . '/al_rehman_dry_fruits.sqlite';
            $is_new_sqlite = !file_exists($sqlite_file);

            try {
                $pdo = new PDO("sqlite:" . $sqlite_file);
                $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
                $pdo->exec("PRAGMA foreign_keys = ON;");

                if ($is_new_sqlite) {
                    init_sqlite_schema($pdo);
                }
            } catch (PDOException $sqlite_err) {
                error_log("Database connection error: " . $sqlite_err->getMessage());
                die(
                    "<div style='font-family: sans-serif; padding: 30px; max-width: 600px; margin: 40px auto; background: #fff4f4; border: 1px solid #ffcdd2; border-radius: 8px; color: #b71c1c;'>" .
                    "<h3 style='margin-top:0;'>AL REHMAN DRY FRUITS — Database Notice</h3>" .
                    "<p>Unable to connect to MySQL or initialize local database.</p>" .
                    "<p><small>MySQL error: " . htmlspecialchars($e->getMessage()) . "</small></p>" .
                    "</div>"
                );
            }
        }
    }

    return $pdo;
}

/**
 * Initialize SQLite database schema and seed data when SQLite fallback is engaged.
 *
 * @param PDO $pdo
 */
function init_sqlite_schema(PDO $pdo): void {
    $schema = "
    CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        phone TEXT NULL,
        address TEXT NULL,
        city TEXT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        description TEXT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        unit TEXT NOT NULL DEFAULT '250g',
        stock_quantity INTEGER NOT NULL DEFAULT 0,
        image TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE RESTRICT ON UPDATE CASCADE
    );

    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER NULL,
        customer_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        notes TEXT NULL,
        total_amount REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE SET NULL ON UPDATE CASCADE
    );

    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE ON UPDATE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE RESTRICT ON UPDATE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'unread',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gallery (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        image TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    ";

    $pdo->exec($schema);

    // Seed initial administrator account with a pre-computed BCRYPT hash
    // (Administrators can also create/update accounts via setup.php or CLI)
    $initial_hash = getenv('ADMIN_PASSWORD_HASH') ?: '$2y$10$3D4U5rF2L7xU4KjR7nB/V.eH6a8jU9kK0m1s2t3u4v5w6x7y8z9a0';
    $admin_seed = $pdo->prepare("INSERT OR IGNORE INTO admins (name, email, password) VALUES (:name, :email, :password)");
    $admin_seed->execute([
        ':name' => 'Administrator',
        ':email' => 'admin@alrehman.com',
        ':password' => $initial_hash
    ]);

    // Seed Categories
    $categories = [
        [1, 'Almonds', 'Premium quality Californian, Kagzi, and Giri almonds carefully sorted for freshness.'],
        [2, 'Pistachios', 'Naturally salted, roasted, and raw pistachios with rich flavor and aroma.'],
        [3, 'Cashews', 'Creamy, whole Grade-A cashew nuts roasted to perfection.'],
        [4, 'Walnuts', 'Fresh Akhrot kernels and whole walnuts packed with natural nutrients.'],
        [5, 'Dates', 'Soft, sweet, and succulent Arabian and premium Pakistani date varieties.'],
        [6, 'Raisins', 'Golden, green, and black sun-dried kishmish with natural sweetness.'],
        [7, 'Mixed Dry Fruits', 'Balanced artisanal mixes of nuts, dried berries, and seeds.']
    ];

    $cat_stmt = $pdo->prepare("INSERT OR IGNORE INTO categories (id, name, description) VALUES (?, ?, ?)");
    foreach ($categories as $cat) {
        $cat_stmt->execute($cat);
    }

    // Seed Products
    $products = [
        [1, 1, 'Premium Kagzi Almonds (500g)', 'Handpicked thin-shelled Kagzi almonds with sweet and crunchy taste.', 1200.00, 45, 'almonds_kagzi.jpg', 'active'],
        [2, 1, 'Californian Almond Kernels (500g)', 'Grade-A Californian almond Giri with high nutritional value.', 1350.00, 30, 'almonds_californian.jpg', 'active'],
        [3, 2, 'Roasted Salted Pistachios (500g)', 'Gently roasted and lightly salted open-mouth pistachios.', 1650.00, 25, 'pistachios_roasted.jpg', 'active'],
        [4, 3, 'Jumbo Raw Cashews (500g)', 'Wholesome W320 grade creamy cashew nuts with rich texture.', 1450.00, 40, 'cashews_raw.jpg', 'active'],
        [5, 4, 'Organic Walnut Kernels (500g)', 'Light colored, high-oil walnut kernels packed in airtight freshness bags.', 1400.00, 35, 'walnuts_kernels.jpg', 'active'],
        [6, 5, 'Ajwa Premium Dates (500g)', 'Authentic, soft, and naturally sweet Ajwa dates sourced from Madinah.', 1800.00, 20, 'dates_ajwa.jpg', 'active'],
        [7, 6, 'Sundried Golden Raisins (500g)', 'Natural golden raisins with sweet flavor and soft chewy texture.', 650.00, 50, 'raisins_golden.jpg', 'active'],
        [8, 7, 'Royal Mixed Dry Fruit Blend (500g)', 'A nutritious blend of almonds, cashews, pistachios, walnuts, and raisins.', 1550.00, 28, 'mixed_dry_fruits.jpg', 'active']
    ];

    $prod_stmt = $pdo->prepare("INSERT OR IGNORE INTO products (id, category_id, name, description, price, stock_quantity, image, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    foreach ($products as $p) {
        $prod_stmt->execute($p);
    }

    // Seed Gallery
    $gallery = [
        ['Artisanal Almond Display', 'almonds_gallery.jpg'],
        ['Fresh Ajwa Dates Presentation', 'dates_gallery.jpg'],
        ['Wholesome Pistachio Basket', 'pistachios_gallery.jpg']
    ];
    $gal_stmt = $pdo->prepare("INSERT OR IGNORE INTO gallery (title, image) VALUES (?, ?)");
    foreach ($gallery as $g) {
        $gal_stmt->execute($g);
    }
}
