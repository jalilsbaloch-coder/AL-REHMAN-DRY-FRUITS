-- ==========================================================
-- AL REHMAN DRY FRUITS
-- Professional E-Commerce Website & Management System
-- MySQL Database Structure & Initial Data (50 Authentic Products)
-- Compatible with MySQL 5.7+ / 8.0+ and phpMyAdmin
-- ==========================================================

CREATE DATABASE IF NOT EXISTS `al_rehman_dry_fruits` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `al_rehman_dry_fruits`;

-- ----------------------------------------------------------
-- Drop existing tables in reverse dependency order
-- ----------------------------------------------------------
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `contact_messages`;
DROP TABLE IF EXISTS `gallery`;
DROP TABLE IF EXISTS `admins`;
DROP TABLE IF EXISTS `customers`;

-- ----------------------------------------------------------
-- Table structure for: customers
-- ----------------------------------------------------------
CREATE TABLE `customers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(120) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `address` TEXT NULL,
  `city` VARCHAR(80) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: categories
-- ----------------------------------------------------------
CREATE TABLE `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `description` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: products
-- ----------------------------------------------------------
CREATE TABLE `products` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `unit` VARCHAR(50) NOT NULL DEFAULT '250g',
  `stock_quantity` INT NOT NULL DEFAULT 0,
  `image` VARCHAR(255) NOT NULL,
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: orders
-- ----------------------------------------------------------
CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `customer_id` INT NULL,
  `customer_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `address` TEXT NOT NULL,
  `city` VARCHAR(80) NOT NULL,
  `notes` TEXT NULL,
  `total_amount` DECIMAL(10,2) NOT NULL,
  `status` ENUM('Pending', 'Confirmed', 'Processing', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_orders_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: order_items
-- ----------------------------------------------------------
CREATE TABLE `order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `quantity` INT NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: contact_messages
-- ----------------------------------------------------------
CREATE TABLE `contact_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('unread', 'read') NOT NULL DEFAULT 'unread',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Table structure for: gallery
-- ----------------------------------------------------------
CREATE TABLE `gallery` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------
-- Initial Seed: Default Administrator Account (Placeholder BCRYPT Hash)
-- ----------------------------------------------------------
INSERT INTO `admins` (`name`, `email`, `password`) VALUES
('Administrator', 'admin@alrehman.com', '$2y$10$Q73uWmsvFpL8vGkZJ/16vOsqf6hO7Q7xQeGZ4ZfDqB0U2Pz7d8W5y');

-- ----------------------------------------------------------
-- Initial Seed: 10 Categories
-- ----------------------------------------------------------
INSERT INTO `categories` (`id`, `name`, `description`) VALUES
(1, 'Almonds', 'Fresh Kagzi, Californian, and Mamra almonds carefully sorted for superior oil content.'),
(2, 'Cashews', 'Plump Grade-A whole and roasted cashews with rich buttery texture.'),
(3, 'Walnuts', 'Mountain-harvested whole walnuts and golden Akhrot halves rich in Omega-3.'),
(4, 'Pistachios', 'Naturally open-mouthed, roasted, salted, and raw green pistachio kernels.'),
(5, 'Raisins', 'Golden Sundarkhani, green Afghani, and seedless black kishmish.'),
(6, 'Dried Fruits', 'Sun-dried figs, apricots, cranberries, berries, prunes, mango, and coconut.'),
(7, 'Dates', 'Authentic Saudi Ajwa, Medjool, Mabroom, Safawi, and Sukkari royal dates.'),
(8, 'Nuts', 'Wholesome hazelnuts, macadamias, Brazil nuts, pecans, and raw/roasted peanuts.'),
(9, 'Seeds', 'Raw nutrient-dense pumpkin, sunflower, chia, flax, and sesame seeds.'),
(10, 'Mixed Dry Fruits', 'Artisanal gourmet mixed nuts, energy trail mixes, seed blends, and gift boxes.');

-- ----------------------------------------------------------
-- Initial Seed: 50 Authentic Dry Fruit & Nut Products
-- ----------------------------------------------------------
INSERT INTO `products` (`id`, `category_id`, `name`, `description`, `price`, `unit`, `stock_quantity`, `image`, `status`) VALUES
(1, 1, 'Almonds (Natural Desi Giri)', 'Crisp mountain-grown almond kernels rich in natural almond oils and Vitamin E.', 850.00, '250g', 55, 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(2, 1, 'California Almonds', 'Grade-A whole Californian nonpareil almonds known for uniform shape and crisp bite.', 1450.00, '500g', 40, 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(3, 1, 'Mamra Almonds', 'Highly prized traditional Mamra almond Giri with superior natural oil content.', 1950.00, '250g', 25, 'https://images.unsplash.com/photo-1568271679468-8e1041935639?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(4, 2, 'Cashews (Whole W320)', 'Plump, creamy, and unroasted whole W320 grade cashew nuts with smooth texture.', 1150.00, '250g', 45, 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(5, 2, 'Roasted Cashews', 'Freshly hot-air roasted cashew nuts offering a golden crisp bite.', 1250.00, '250g', 35, 'https://images.unsplash.com/photo-1536591375315-1b83689045b8?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(6, 3, 'Walnuts (Whole In-Shell)', 'Traditional thin-shelled whole mountain walnuts naturally dried to lock in fresh flavor.', 750.00, '500g', 60, 'https://images.unsplash.com/photo-1589476993333-f55b84301219?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(7, 3, 'Walnut Kernels (Akhrot Giri)', 'Extra-light, hand-sorted halved walnut kernels rich in natural Omega-3 fatty acids.', 1100.00, '250g', 45, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(8, 4, 'Pistachios (Raw Kernels)', 'Vibrant emerald-green unshelled pistachio kernels, ideal for cooking and garnishing.', 1650.00, '250g', 30, 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(9, 4, 'Roasted Pistachios', 'Naturally open-mouthed Iranian pistachios lightly roasted for an aromatic crunch.', 1350.00, '250g', 40, 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(10, 4, 'Salted Pistachios', 'Crisp roasted in-shell pistachios seasoned with a delicate touch of pure sea salt.', 1350.00, '250g', 45, 'https://images.unsplash.com/photo-1525904097878-94fb15835963?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(11, 5, 'Raisins (Sundarkhani)', 'Classic sweet sun-cured raisins with soft chewy texture and balanced sweetness.', 450.00, '250g', 65, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(12, 5, 'Golden Raisins', 'Selected golden Kishmish with bright amber tone and delicate honeyed fruit notes.', 480.00, '250g', 55, 'https://images.unsplash.com/photo-1608797178974-15b35a61dd75?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(13, 5, 'Black Raisins', 'Juicy seedless black raisins packed with natural fruit sugars and dietary fiber.', 550.00, '250g', 40, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(14, 5, 'Green Raisins', 'Slender Afghani long green Kishmish featuring a delightful sweet-tart profile.', 490.00, '250g', 50, 'https://images.unsplash.com/photo-1608797179040-410c5b5f25bf?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(15, 6, 'Dried Figs (Injeer)', 'Tender ring-tied sun-dried figs filled with fine crunchy seeds and rich sweetness.', 1200.00, '250g', 35, 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(16, 6, 'Dried Apricots', 'Naturally sun-ripened valley apricots with deep amber color and sweet-tangy taste.', 600.00, '250g', 50, 'https://images.unsplash.com/photo-1595231712325-9fcca2b704c7?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(17, 6, 'Dried Dates (Chuara)', 'Clean yellow dried Chuara dates with firm chewy flesh, ideal for milk beverages.', 450.00, '500g', 60, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(18, 7, 'Ajwa Dates', 'Authentic, tender black Ajwa dates cultivated in Madinah Al-Munawwarah groves.', 1800.00, '500g', 30, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(19, 7, 'Medjool Dates', 'Jumbo succulent Medjool dates offering a rich caramel flavor and melting softness.', 1950.00, '500g', 25, 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(20, 7, 'Mabroom Dates', 'Slender, firm, and mildly sweet Saudi Mabroom dates with a pleasant chew.', 1400.00, '500g', 35, 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(21, 7, 'Safawi Dates', 'Deep black Saudi dates characterized by moist flesh and refined moderate sweetness.', 1200.00, '500g', 40, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(22, 7, 'Sukkari Dates', 'Golden-hued royal Sukkari dates offering a soft, melt-in-mouth sweetness.', 1150.00, '500g', 35, 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(23, 6, 'Dried Cranberries', 'Tart and zesty ruby-red dried cranberries, ideal for breakfast granolas and baking.', 750.00, '250g', 45, 'https://images.unsplash.com/photo-1577058097941-86a0322fd3d5?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(24, 6, 'Dried Blueberries', 'Intensely flavorful wild dried blueberries loaded with natural fruit antioxidants.', 1250.00, '200g', 30, 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(25, 6, 'Dried Prunes', 'Pitted, tender dried plums (Aloo Bukhara) with balanced tangy-sweet richness.', 650.00, '250g', 45, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(26, 6, 'Dried Mulberries', 'Sweet white mountain mulberries dried naturally in clear high-altitude sunshine.', 600.00, '250g', 40, 'https://images.unsplash.com/photo-1595231712325-9fcca2b704c7?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(27, 6, 'Dried Mango', 'Chewy sun-ripened tropical mango slices preserving pure aroma with no artificial colors.', 700.00, '250g', 35, 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(28, 6, 'Dried Pineapple', 'Naturally sweet and tangy dried pineapple slices with a pleasant chewy texture.', 850.00, '250g', 30, 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(29, 6, 'Dried Coconut', 'Clean sliced dried coconut (Khopra) with rich natural nutty flavor.', 400.00, '250g', 60, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(30, 6, 'Coconut Chips', 'Crisply toasted, thin dried coconut chips providing a fragrant breakfast crunch.', 450.00, '200g', 45, 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(31, 8, 'Hazelnuts', 'Whole skinless roasted hazelnuts featuring a delicate aroma and crisp crunch.', 1450.00, '250g', 30, 'https://images.unsplash.com/photo-1589476993333-f55b84301219?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(32, 8, 'Macadamia Nuts', 'Buttery, rich, and creamy whole macadamia nuts celebrated worldwide.', 2200.00, '250g', 20, 'https://images.unsplash.com/photo-1536591375315-1b83689045b8?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(33, 8, 'Brazil Nuts', 'Jumbo raw Amazonian Brazil nuts with an earthy taste, rich in organic selenium.', 2100.00, '250g', 20, 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(34, 8, 'Pecans', 'Crisp, naturally sweet pecan halves with tender grooves, perfect for desserts.', 1850.00, '250g', 25, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(35, 8, 'Peanuts', 'Clean shelled raw peanuts with red skins intact, suitable for roasting or boiling.', 450.00, '500g', 70, 'https://images.unsplash.com/photo-1567892322481-8386348c48a7?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(36, 8, 'Roasted Peanuts', 'Freshly hot-sand roasted peanuts lightly salted to deliver a classic savory crunch.', 550.00, '500g', 65, 'https://images.unsplash.com/photo-1536591375315-1b83689045b8?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(37, 9, 'Pumpkin Seeds', 'Grade-A raw hull-less green pumpkin seeds rich in zinc, magnesium, and protein.', 650.00, '250g', 50, 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(38, 9, 'Sunflower Seeds', 'Shelled raw sunflower seed kernels with a gentle nutty taste for yogurt and oatmeal.', 450.00, '250g', 55, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(39, 9, 'Chia Seeds', '100% natural black chia seeds rich in soluble fiber and plant Omega-3 fatty acids.', 480.00, '250g', 60, 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(40, 9, 'Flax Seeds', 'Golden-brown whole flaxseeds known for high dietary fiber and natural plant lignans.', 320.00, '250g', 70, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(41, 9, 'Sesame Seeds', 'Clean pearly-white natural sesame seeds with a sweet nutty aroma.', 300.00, '250g', 75, 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(42, 10, 'Mixed Dry Fruits', 'Wholesome balanced blend of almonds, cashews, pistachios, walnuts, and raisins.', 1350.00, '500g', 40, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(43, 10, 'Premium Mixed Nuts', 'Exclusive 100% nut mix featuring California almonds, cashews, pistachios, and walnuts.', 1650.00, '500g', 35, 'https://images.unsplash.com/photo-1536591375315-1b83689045b8?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(44, 10, 'Trail Mix', 'Energizing assortment of roasted nuts, tart cranberries, pumpkin seeds, and raisins.', 1150.00, '500g', 45, 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(45, 10, 'Dry Fruit Gift Mix', 'Luxury presentation assortment containing handpicked jumbo nuts, figs, and dates.', 2850.00, '750g', 25, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(46, 10, 'Roasted Mixed Nuts', 'Freshly batch-roasted almonds, cashews, and pistachios with an intense roasted aroma.', 1750.00, '500g', 30, 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(47, 10, 'Salted Mixed Nuts', 'Savory snack mix combining roasted almonds, cashews, and peanuts in fine salt.', 1750.00, '500g', 30, 'https://images.unsplash.com/photo-1525904097878-94fb15835963?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(48, 10, 'Dry Fruit & Seed Mix', 'Wholesome breakfast blend of almond slivers, walnut pieces, pumpkin seeds, and chia.', 1250.00, '500g', 40, 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(49, 10, 'Premium Dates & Nuts Mix', 'Gourmet selection of succulent dates stuffed with whole crisp almonds and walnuts.', 1950.00, '500g', 25, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&h=800&q=85', 'active'),
(50, 10, 'Special AL REHMAN Dry Fruit Mix', 'The master signature harvest blend of AL REHMAN DRY FRUITS: Mamra almonds, cashews, and dates.', 2400.00, '650g', 30, 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&h=800&q=85', 'active');
