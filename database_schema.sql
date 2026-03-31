-- =============================================
-- SPORTNEST Database Schema
-- Sports Shopping Website Database
-- =============================================

-- =============================================
-- 1. TABLE CREATION QUERIES
-- =============================================

-- Users Table - Stores user registration and login information
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT,
    phone TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products Table - Stores all products available for sale
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER,
    category TEXT NOT NULL,
    sub_category TEXT,
    brand TEXT,
    img TEXT,
    images TEXT,
    description TEXT,
    stock INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table - Product categories
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Shopping Cart Table - Stores user's cart items
CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    session_id TEXT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    price INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (product_id) REFERENCES products (id)
);

-- Orders Table - Stores order information
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    order_number TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT,
    shipping_address TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    total_amount INTEGER NOT NULL,
    discount_amount INTEGER DEFAULT 0,
    shipping_charge INTEGER DEFAULT 0,
    final_amount INTEGER NOT NULL,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
    payment_method TEXT,
    payment_status TEXT DEFAULT 'pending' CHECK(payment_status IN ('pending', 'completed', 'failed', 'refunded')),
    payment_id TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Order Items Table - Stores individual items in each order
CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    product_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products (id)
);

-- Payments Table - Tracks payment information
CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    user_id INTEGER,
    payment_id TEXT UNIQUE,
    transaction_id TEXT,
    payment_method TEXT NOT NULL,
    amount INTEGER NOT NULL,
    currency TEXT DEFAULT 'INR',
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'completed', 'failed', 'cancelled', 'refunded')),
    response_data TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders (id),
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Wishlist Table - Stores user's wishlist items
CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    UNIQUE(user_id, product_id)
);

-- Product Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    title TEXT,
    comment TEXT,
    is_approved INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- =============================================
-- 2. SAMPLE INSERT DATA
-- =============================================

-- Insert Sample Categories
INSERT INTO categories (name, description) VALUES 
('Football', 'All football equipment and accessories'),
('Badminton', 'Badminton rackets, shuttles, and accessories'),
('Cricket', 'Cricket bats, balls, and protective gear'),
('Basketball', 'Basketballs and basketball accessories'),
('Tennis', 'Tennis rackets and balls'),
('Hockey', 'Field hockey and ice hockey equipment'),
('Cycling', 'Cycling gear and accessories'),
('Gym & Fitness', 'Gym equipment and fitness accessories'),
('Accessories', 'Sports bags, water bottles, and other accessories'),
('Shoes', 'Sports shoes for various activities');

-- Insert Sample Products
INSERT INTO products (name, price, original_price, category, brand, img, description, stock) VALUES 
-- Football Products
('Ashtang Football 3.0', 1499, 1999, 'football', 'Ashtang', 'assets/football.webp', 'Premium quality football with superior grip and durability', 50),
('Dominator Studs', 2999, 3999, 'football', 'Dominator', 'assets/Dominator.jpg', 'High-performance football studs for maximum traction', 30),
('Classic Football', 1299, 1599, 'football', 'Nivia', 'assets/football.webp', 'Traditional football design with excellent ball control', 45),
('Pro Football Boots', 3499, 4499, 'football', 'Nike', 'assets/Dominator.jpg', 'Professional-grade football boots', 25),
('Training Football', 999, 1299, 'football', 'Nivia', 'assets/football.webp', 'Durable training football', 60),

-- Badminton Products
('Attack Badminton Racket', 1850, 2500, 'badminton', 'Nivia', 'assets/AttackBadmintonRacket.jpg', 'Lightweight racket with powerful attack', 40),
('Shuttlecocks (12pk)', 1200, 1500, 'badminton', 'Nivia', 'assets/Shuttlecocks(12pk).jpg', 'Pack of 12 high-quality shuttlecocks', 100),
('Pro Badminton Racket', 2200, 3000, 'badminton', 'Yonex', 'assets/AttackBadmintonRacket.jpg', 'Professional badminton racket', 20),
('Badminton Net', 1599, 1999, 'badminton', 'Nivia', 'assets/Shuttlecocks(12pk).jpg', 'Sturdy badminton net', 35),
('Badminton Grip (Pack)', 399, 599, 'badminton', 'Nivia', 'assets/Shuttlecocks(12pk).jpg', 'Comfortable grip tape pack', 80),

-- Accessories
('BLEND DUFFLE BAG', 899, 1199, 'accessories', 'Nivia', 'assets/Blenddufflebag.jpg', '20L duffle bag with shoe compartment', 50),
('Training Bibs (Set)', 599, 799, 'accessories', 'Nivia', 'assets/TrainingBibs(Set).jpg', 'Colorful training bibs set', 40),
('Sports Water Bottle', 299, 499, 'accessories', 'Nivia', 'assets/NiviaGymBag.jpg', 'Insulated water bottle', 100),
('Sweat Bands (Set)', 199, 299, 'accessories', 'Nivia', 'assets/TrainingBibs(Set).jpg', 'Absorbent sweat bands', 75),
('Sports Towel', 349, 499, 'accessories', 'Nivia', 'assets/NiviaGymBag.jpg', 'Quick-dry sports towel', 60),

-- Cricket Products
('Cricket Bat - Professional', 2999, 3999, 'cricket', 'SS', 'cricketbat/cricketbat1.jpg', 'Premium willow cricket bat', 25),
('Cricket Ball (Pack of 6)', 899, 1199, 'cricket', 'Duke', 'cricketball/cricketball1.jpg', 'Match grade cricket balls', 50),
('Cricket Helmet', 1499, 1999, 'cricket', 'SS', 'crickethelmet/helmet1.jpg', 'Protective cricket helmet', 30),
('Cricket Gloves', 1199, 1599, 'cricket', 'SG', 'cricketglove/glove1.jpg', 'Batting gloves with padding', 35),
('Cricket Pads', 1899, 2499, 'cricket', 'SG', 'cricketpads/pads1.jpg', 'Leg pads for batsmen', 28),

-- Basketball Products
('Pro Basketball', 1299, 1699, 'basketball', 'Nike', 'assets/football.webp', 'Indoor/Outdoor basketball', 40),
('Basketball Hoop', 8999, 12999, 'basketball', 'Spalding', 'assets/football.webp', 'Portable basketball hoop', 10),

-- Gym Products
('Gym Bag', 899, 1199, 'accessories', 'Nivia', 'assets/NiviaGymBag.jpg', 'Spacious gym bag', 45),
('Yoga Mat', 599, 899, 'Gym & Fitness', 'Nivia', 'assets/NiviaGymBag.jpg', 'Non-slip yoga mat', 70),
('Dumbbells Set (5kg)', 1499, 1999, 'Gym & Fitness', 'Nivia', 'assets/NiviaGymBag.jpg', 'Adjustable dumbbells', 20);

-- Insert Sample Users
INSERT INTO users (email, password, name, phone, address, city, state, pincode) VALUES 
('admin@sportnest.com', 'admin123', 'Admin User', '9876543210', '123 Main Street', 'Mumbai', 'Maharashtra', '400001'),
('john.doe@email.com', 'john123', 'John Doe', '9876543211', '456 Oak Avenue', 'Delhi', 'Delhi', '110001'),
('jane.smith@email.com', 'jane123', 'Jane Smith', '9876543212', '789 Pine Road', 'Bangalore', 'Karnataka', '560001'),
('user@nivia.com', 'password', 'NIVIA User', '9876543213', '321 Sports Complex', 'Chennai', 'Tamil Nadu', '600001');

-- Insert Sample Orders
INSERT INTO orders (user_id, order_number, customer_name, customer_email, customer_phone, shipping_address, city, state, pincode, total_amount, discount_amount, shipping_charge, final_amount, status, payment_method, payment_status) VALUES 
(2, 'SN-2024-001', 'John Doe', 'john.doe@email.com', '9876543211', '456 Oak Avenue, Sector 15', 'Delhi', 'Delhi', '110001', 4498, 0, 50, 4548, 'delivered', 'online', 'completed'),
(2, 'SN-2024-002', 'John Doe', 'john.doe@email.com', '9876543211', '456 Oak Avenue, Sector 15', 'Delhi', 'Delhi', '110001', 2199, 200, 0, 1999, 'processing', 'online', 'completed'),
(3, 'SN-2024-003', 'Jane Smith', 'jane.smith@email.com', '9876543212', '789 Pine Road, MG Road', 'Bangalore', 'Karnataka', '560001', 5998, 500, 50, 5548, 'shipped', 'cod', 'pending'),
(4, 'SN-2024-004', 'NIVIA User', 'user@nivia.com', '9876543213', '321 Sports Complex', 'Chennai', 'Tamil Nadu', '600001', 1499, 0, 0, 1499, 'pending', 'online', 'pending');

-- Insert Sample Order Items
INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, total_price) VALUES 
(1, 1, 'Ashtang Football 3.0', 1499, 1, 1499),
(1, 11, 'BLEND DUFFLE BAG', 899, 2, 1798),
(1, 12, 'Training Bibs (Set)', 599, 2, 1198),
(2, 6, 'Attack Badminton Racket', 1850, 1, 1850),
(2, 7, 'Shuttlecocks (12pk)', 1200, 1, 1200),
(3, 2, 'Dominator Studs', 2999, 1, 2999),
(3, 5, 'Training Football', 999, 2, 1998),
(3, 4, 'Pro Football Boots', 3499, 1, 3499),
(4, 1, 'Ashtang Football 3.0', 1499, 1, 1499);

-- Insert Sample Payments
INSERT INTO payments (order_id, user_id, payment_id, transaction_id, payment_method, amount, status) VALUES 
(1, 2, 'PAY-2024-001', 'TXN-ABC123', 'card', 4548, 'completed'),
(2, 2, 'PAY-2024-002', 'TXN-DEF456', 'upi', 1999, 'completed'),
(3, 3, 'PAY-2024-003', NULL, 'cod', 5548, 'pending'),
(4, 4, 'PAY-2024-004', 'TXN-GHI789', 'card', 1499, 'completed');

-- Insert Sample Wishlist Items
INSERT INTO wishlist (user_id, product_id) VALUES 
(2, 1),
(2, 2),
(2, 6),
(3, 4),
(3, 7),
(4, 11);

-- Insert Sample Reviews
INSERT INTO reviews (product_id, user_id, rating, title, comment) VALUES 
(1, 2, 5, 'Great Football!', 'Excellent quality and durability. Worth the price!'),
(6, 2, 4, 'Good Racket', 'Nice racket but slightly heavy. Good for beginners.'),
(11, 3, 5, 'Amazing Bag', 'Very spacious and durable. Perfect for gym and sports.'),
(2, 3, 4, 'Good Studs', 'Comfortable but could be more durable.');

-- =============================================
-- 3. EXAMPLE QUERIES
-- =============================================

-- =============================================
-- USER QUERIES
-- =============================================

-- Get all users
SELECT * FROM users;

-- Get user by email (login)
SELECT * FROM users WHERE email = 'john.doe@email.com';

-- Get user by ID
SELECT id, email, name, phone, address, city, state, pincode, created_at FROM users WHERE id = 2;

-- Update user profile
UPDATE users SET phone = '9999999999', address = 'New Address', city = 'Pune' WHERE id = 2;

-- =============================================
-- PRODUCT QUERIES
-- =============================================

-- Get all products
SELECT * FROM products;

-- Get all active products
SELECT * FROM products WHERE is_active = 1;

-- Get product by ID
SELECT * FROM products WHERE id = 1;

-- Get products by category
SELECT * FROM products WHERE category = 'football';

-- Get products by category with details
SELECT id, name, price, original_price, category, brand, img, description, stock 
FROM products 
WHERE category = 'football' AND is_active = 1;

-- Get products with discount (on sale)
SELECT * FROM products WHERE original_price > price;

-- Search products by name
SELECT * FROM products WHERE name LIKE '%football%';

-- Get products by price range
SELECT * FROM products WHERE price BETWEEN 500 AND 2000;

-- Get all categories
SELECT * FROM categories;

-- Get product count by category
SELECT category, COUNT(*) as product_count FROM products GROUP BY category;

-- Get low stock products (less than 10 items)
SELECT * FROM products WHERE stock < 10;

-- Get top 5 expensive products
SELECT * FROM products ORDER BY price DESC LIMIT 5;

-- Get top 5 cheapest products
SELECT * FROM products ORDER BY price ASC LIMIT 5;

-- =============================================
-- SHOPPING CART QUERIES
-- =============================================

-- Add item to cart
INSERT INTO cart (user_id, product_id, quantity, price) VALUES (2, 1, 2, 1499);

-- Get cart items for a user (with product details)
SELECT c.id, c.product_id, c.quantity, c.price, p.name, p.img, (c.quantity * c.price) as total
FROM cart c
JOIN products p ON c.product_id = p.id
WHERE c.user_id = 2;

-- Get cart total for a user
SELECT SUM(c.quantity * c.price) as cart_total
FROM cart c
WHERE c.user_id = 2;

-- Get cart item count for a user
SELECT COUNT(*) as cart_count FROM cart WHERE user_id = 2;

-- Update cart item quantity
UPDATE cart SET quantity = 3 WHERE id = 1 AND user_id = 2;

-- Remove item from cart
DELETE FROM cart WHERE id = 1 AND user_id = 2;

-- Clear entire cart for a user
DELETE FROM cart WHERE user_id = 2;

-- =============================================
-- ORDER QUERIES
-- =============================================

-- Get all orders for a user
SELECT * FROM orders WHERE user_id = 2 ORDER BY created_at DESC;

-- Get order details with items
SELECT o.*, oi.product_name, oi.quantity, oi.product_price, oi.total_price
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
WHERE o.user_id = 2
ORDER BY o.created_at DESC;

-- Get single order with all details
SELECT o.id as order_id, o.order_number, o.total_amount, o.status, o.payment_status, 
       o.customer_name, o.customer_email, o.shipping_address, o.city, o.state, o.pincode,
       oi.product_name, oi.quantity, oi.product_price, oi.total_price as item_total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
WHERE o.id = 1;

-- Get order by order number
SELECT * FROM orders WHERE order_number = 'SN-2024-001';

-- Get orders by status
SELECT * FROM orders WHERE status = 'delivered';

-- Get orders by payment status
SELECT * FROM orders WHERE payment_status = 'completed';

-- Get total revenue
SELECT SUM(final_amount) as total_revenue FROM orders WHERE payment_status = 'completed';

-- Get monthly revenue
SELECT strftime('%Y-%m', created_at) as month, SUM(final_amount) as revenue 
FROM orders 
WHERE payment_status = 'completed' 
GROUP BY strftime('%Y-%m', created_at);

-- Get order count by status
SELECT status, COUNT(*) as count FROM orders GROUP BY status;

-- Update order status
UPDATE orders SET status = 'shipped', updated_at = CURRENT_TIMESTAMP WHERE id = 1;

-- Cancel order
UPDATE orders SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE id = 1;

-- =============================================
-- PAYMENT QUERIES
-- =============================================

-- Get all payments
SELECT * FROM payments;

-- Get payment by order ID
SELECT * FROM payments WHERE order_id = 1;

-- Get payment by payment ID
SELECT * FROM payments WHERE payment_id = 'PAY-2024-001';

-- Get payments by status
SELECT * FROM payments WHERE status = 'completed';

-- Get payments by user
SELECT p.*, o.order_number
FROM payments p
JOIN orders o ON p.order_id = o.id
WHERE p.user_id = 2;

-- Update payment status
UPDATE payments SET status = 'completed', transaction_id = 'TXN-NEW123' WHERE id = 1;

-- =============================================
-- WISHLIST QUERIES
-- =============================================

-- Get wishlist for a user (with product details)
SELECT w.id, w.product_id, p.name, p.price, p.img
FROM wishlist w
JOIN products p ON w.product_id = p.id
WHERE w.user_id = 2;

-- Add item to wishlist
INSERT INTO wishlist (user_id, product_id) VALUES (2, 3);

-- Remove item from wishlist
DELETE FROM wishlist WHERE user_id = 2 AND product_id = 3;

-- Check if product is in wishlist
SELECT * FROM wishlist WHERE user_id = 2 AND product_id = 1;

-- =============================================
-- REVIEW QUERIES
-- =============================================

-- Get reviews for a product (with user name)
SELECT r.*, u.name as user_name
FROM reviews r
JOIN users u ON r.user_id = u.id
WHERE r.product_id = 1 AND r.is_approved = 1;

-- Get average rating for a product
SELECT AVG(rating) as avg_rating, COUNT(*) as review_count
FROM reviews 
WHERE product_id = 1 AND is_approved = 1;

-- Add a review
INSERT INTO reviews (product_id, user_id, rating, title, comment) 
VALUES (1, 3, 5, 'Excellent Product', 'Best football I have ever used!');

-- =============================================
-- ADVANCED QUERIES
-- =============================================

-- Get best selling products
SELECT p.id, p.name, SUM(oi.quantity) as total_sold
FROM products p
JOIN order_items oi ON p.id = oi.product_id
JOIN orders o ON oi.order_id = o.id
WHERE o.payment_status = 'completed' AND o.status != 'cancelled'
GROUP BY p.id
ORDER BY total_sold DESC
LIMIT 10;

-- Get user's purchase history
SELECT o.id, o.order_number, o.created_at, o.final_amount, o.status, o.payment_status,
       GROUP_CONCAT(oi.product_name || ' x' || oi.quantity) as items
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
WHERE o.user_id = 2
GROUP BY o.id
ORDER BY o.created_at DESC;

-- Get category-wise sales
SELECT p.category, SUM(oi.quantity) as items_sold, SUM(oi.total_price) as revenue
FROM products p
JOIN order_items oi ON p.id = oi.product_id
JOIN orders o ON oi.order_id = o.id
WHERE o.payment_status = 'completed' AND o.status != 'cancelled'
GROUP BY p.category;

-- Get recent orders with customer details
SELECT o.id, o.order_number, u.name, u.email, o.final_amount, o.status, o.created_at
FROM orders o
JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC
LIMIT 20;

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);

