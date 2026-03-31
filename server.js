const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 9001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from current directory
app.use(express.static(path.join(__dirname)));

// Database setup
const db = new sqlite3.Database('./nivia_sports.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    // Products table
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price INTEGER NOT NULL,
        category TEXT NOT NULL,
        img TEXT,
        images TEXT,
        description TEXT
    )`);

    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT,
        phone TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        pincode TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Add new columns if they don't exist (for existing databases)
    db.run("ALTER TABLE users ADD COLUMN phone TEXT", (err) => {});
    db.run("ALTER TABLE users ADD COLUMN address TEXT", (err) => {});
    db.run("ALTER TABLE users ADD COLUMN city TEXT", (err) => {});
    db.run("ALTER TABLE users ADD COLUMN state TEXT", (err) => {});
    db.run("ALTER TABLE users ADD COLUMN pincode TEXT", (err) => {});

    // Orders table - with all necessary columns
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        order_number TEXT,
        customer_name TEXT,
        customer_email TEXT,
        customer_phone TEXT,
        shipping_address TEXT,
        city TEXT,
        state TEXT,
        pincode TEXT,
        total_amount INTEGER NOT NULL,
        discount_amount INTEGER DEFAULT 0,
        shipping_charge INTEGER DEFAULT 0,
        final_amount INTEGER NOT NULL,
        status TEXT DEFAULT 'pending',
        payment_method TEXT,
        payment_status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
    )`);

    // Add new columns to orders table if they don't exist
    db.run("ALTER TABLE orders ADD COLUMN order_number TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN customer_name TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN customer_email TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN customer_phone TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN shipping_address TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN city TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN state TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN pincode TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN discount_amount INTEGER DEFAULT 0", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN shipping_charge INTEGER DEFAULT 0", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN final_amount INTEGER", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN payment_method TEXT", (err) => {});
    db.run("ALTER TABLE orders ADD COLUMN payment_status TEXT DEFAULT 'pending'", (err) => {});

// Order items table
    db.run(`CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        product_id INTEGER,
        quantity INTEGER NOT NULL,
        price INTEGER NOT NULL,
        product_name TEXT,
        product_image TEXT,
        total_price INTEGER,
        FOREIGN KEY (order_id) REFERENCES orders (id),
        FOREIGN KEY (product_id) REFERENCES products (id)
    )`);

    // Add new columns to order_items if they don't exist
    db.run("ALTER TABLE order_items ADD COLUMN product_name TEXT", (err) => {});
    db.run("ALTER TABLE order_items ADD COLUMN product_image TEXT", (err) => {});
    db.run("ALTER TABLE order_items ADD COLUMN total_price INTEGER", (err) => {});

    // UPGRADE PRODUCTS TABLE SCHEMA for task requirements
    db.run("ALTER TABLE products ADD COLUMN brand TEXT", (err) => {
        if (err && !err.message.includes('duplicate column')) console.error('Brand column add error:', err.message);
    });
    db.run("ALTER TABLE products ADD COLUMN stock INTEGER DEFAULT 999", (err) => {
        if (err && !err.message.includes('duplicate column')) console.error('Stock column add error:', err.message);
    });
    // Rename img to image for task spec (if possible; SQLite limited, so keep img and alias in queries)

    // Insert sample data
    insertSampleData();
}

// Insert sample products data
function insertSampleData() {
    const products = [
        // Football Products (5)
        { name: "Ashtang Football 3.0", price: 1499, category: "football", img: "assets/football.webp", images: JSON.stringify(["assets/football.webp", "assets/footballground.jpg.jpeg", "assets/football.webp", "assets/footballground.jpg.jpeg"]), description: "Premium quality football with superior grip and durability, perfect for professional matches and training sessions." },
        { name: "Dominator Studs", price: 2999, category: "football", img: "assets/Dominator.jpg", images: JSON.stringify(["assets/Dominator.jpg", "assets/footballground.jpg.jpeg", "assets/Dominator.jpg", "assets/footballground.jpg.jpeg"]), description: "High-performance football studs designed for maximum traction and comfort on various playing surfaces." },
        { name: "Classic Football", price: 1299, category: "football", img: "assets/football.webp", images: JSON.stringify(["assets/football.webp", "assets/footballground.jpg.jpeg", "assets/football.webp", "assets/footballground.jpg.jpeg"]), description: "Traditional football design with excellent ball control and weather-resistant materials for outdoor play." },
        { name: "Pro Football Boots", price: 3499, category: "football", img: "assets/Dominator.jpg", images: JSON.stringify(["assets/Dominator.jpg", "assets/footballground.jpg.jpeg", "assets/Dominator.jpg", "assets/footballground.jpg.jpeg"]), description: "Professional-grade football boots with advanced cushioning and support for enhanced performance." },
        { name: "Training Football", price: 999, category: "football", img: "assets/football.webp", images: JSON.stringify(["assets/football.webp", "assets/footballground.jpg.jpeg", "assets/football.webp", "assets/footballground.jpg.jpeg"]), description: "Durable training football ideal for practice sessions, built to withstand heavy use and maintain shape." },

        // Badminton Products (5)
        { name: "Attack Badminton Racket", price: 1850, category: "badminton", img: "assets/AttackBadmintonRacket.jpg", images: JSON.stringify(["assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg"]), description: "Lightweight badminton racket with powerful attack capabilities, perfect for aggressive players." },
        { name: "Shuttlecocks (12pk)", price: 1200, category: "badminton", img: "assets/Shuttlecocks(12pk).jpg", images: JSON.stringify(["assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg"]), description: "Pack of 12 high-quality shuttlecocks with consistent flight and durability for extended play." },
        { name: "Pro Badminton Racket", price: 2200, category: "badminton", img: "assets/AttackBadmintonRacket.jpg", images: JSON.stringify(["assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg", "assets/AttackBadmintonRacket.jpg"]), description: "Professional badminton racket with precision balance and superior control for competitive play." },
        { name: "Badminton Net", price: 1599, category: "badminton", img: "assets/Shuttlecocks(12pk).jpg", images: JSON.stringify(["assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg"]), description: "Sturdy badminton net with easy setup, designed for indoor and outdoor court use." },
        { name: "Badminton Grip (Pack)", price: 399, category: "badminton", img: "assets/Shuttlecocks(12pk).jpg", images: JSON.stringify(["assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg"]), description: "Comfortable grip tape pack for improved racket handling and reduced slipping during intense matches." },

        // Accessories Products (5)
        { name: "BLEND DUFFLE BAG", price: 899, category: "accessories", img: "assets/Blenddufflebag.jpg", images: JSON.stringify(["assets/Blenddufflebag.jpg", "assets/Blenddufflebag.jpg", "assets/Blenddufflebag.jpg", "assets/Blenddufflebag.jpg"]), description: "Whether you're headed to the turf, track, or a weekend break—NIVIA BLEND DUFFLE BAGpacks just enough without holding you back. With a spacious main compartment, ventilated shoe zone, and mesh flap storage, this 20L dynamo keeps your essentials in check and your energy focused on the next move." },
        { name: "Training Bibs (Set)", price: 599, category: "accessories", img: "assets/TrainingBibs(Set).jpg", images: JSON.stringify(["assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg"]), description: "Colorful training bibs set for team identification and tactical training exercises." },
        { name: "Sports Water Bottle", price: 299, category: "accessories", img: "assets/NiviaGymBag.jpg", images: JSON.stringify(["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"]), description: "Insulated water bottle to keep drinks cool during workouts and maintain hydration." },
        { name: "Sweat Bands (Set)", price: 199, category: "accessories", img: "assets/TrainingBibs(Set).jpg", images: JSON.stringify(["assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg", "assets/TrainingBibs(Set).jpg"]), description: "Absorbent sweat bands to keep sweat out of your eyes and maintain focus during exercise." },
        { name: "Sports Towel", price: 349, category: "accessories", img: "assets/NiviaGymBag.jpg", images: JSON.stringify(["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"]), description: "Quick-dry sports towel for wiping sweat and maintaining hygiene during training sessions." }
    ];

    // Check if products already exist
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
        if (err) {
            console.error('Error checking products:', err.message);
            return;
        }

        if (row.count === 0) {
            // Insert products
    const stmt = db.prepare("INSERT INTO products (name, price, category, img, images, description, brand, stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"); 
    products.forEach(product => {
        stmt.run(product.name, product.price, product.category, product.img, product.images, product.description, 'Sample', 999);
    });
            stmt.finalize();
            console.log('Sample products inserted.');
        }
    });

    // Create default admin user
    db.get("SELECT COUNT(*) as count FROM users WHERE email = 'user@nivia.com'", (err, row) => {
        if (err) {
            console.error('Error checking users:', err.message);
            return;
        }

        if (row.count === 0) {
            db.run("INSERT INTO users (email, password, name) VALUES (?, ?, ?)", ['user@nivia.com', 'password', 'NIVIA Admin']);
            console.log('Default admin user created.');
        }
    });
}

// API Routes

// Get all products
app.get('/api/products', (req, res) => {
    db.all("SELECT * FROM products", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        // Parse images JSON string back to array
        rows.forEach(row => {
            if (row.images) {
                row.images = JSON.parse(row.images);
            }
        });
        res.json(rows);
    });
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
    db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row && row.images) {
            row.images = JSON.parse(row.images);
        }
        res.json(row);
    });
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
    db.all("SELECT * FROM products WHERE category = ?", [req.params.category], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        rows.forEach(row => {
            if (row.images) {
                row.images = JSON.parse(row.images);
            }
        });
        res.json(rows);
    });
});

// User login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    db.get("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json({ success: true, user: { id: row.id, email: row.email, name: row.name } });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    });
});

// User registration
app.post('/api/register', (req, res) => {
    const { name, email, password, phone, address, city, state, pincode } = req.body;
    
    // Check if user already exists
    db.get("SELECT id FROM users WHERE email = ?", [email], (err, row) => {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        
        if (row) {
            res.status(400).json({ success: false, message: 'User with this email already exists' });
            return;
        }
        
        // Insert new user
        db.run(
            "INSERT INTO users (name, email, password, phone, address, city, state, pincode) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [name, email, password, phone || '', address || '', city || '', state || '', pincode || ''],
            function(err) {
                if (err) {
                    res.status(500).json({ success: false, error: err.message });
                    return;
                }
                
                res.json({ 
                    success: true, 
                    message: 'Registration successful',
                    user: { id: this.lastID, email, name }
                });
            }
        );
    });
});

// Create order
app.post('/api/orders', (req, res) => {
    const { user_id, items, total_amount } = req.body;

    db.run("INSERT INTO orders (user_id, total_amount, final_amount) VALUES (?, ?, ?)", [user_id, total_amount, total_amount], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        const orderId = this.lastID;

        // First, get product details to store in order_items
        const productIds = items.map(item => item.id);
        const placeholders = productIds.map(() => '?').join(',');
        
        db.all(`SELECT id, name, img, price FROM products WHERE id IN (${placeholders})`, productIds, (err, products) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            // Create a map for quick lookup
            const productMap = {};
            products.forEach(p => {
                productMap[p.id] = p;
            });

            // Insert order items with product details
            const stmt = db.prepare("INSERT INTO order_items (order_id, product_id, quantity, price, product_name, product_image, total_price) VALUES (?, ?, ?, ?, ?, ?, ?)");
            items.forEach(item => {
                const product = productMap[item.id] || {};
                const totalPrice = (item.price || 0) * (item.quantity || 1);
                stmt.run(
                    orderId, 
                    item.id, 
                    item.quantity || 1, 
                    item.price || 0, 
                    product.name || 'Unknown Product',
                    product.img || '',
                    totalPrice
                );
            });
            stmt.finalize();

            res.json({ success: true, order_id: orderId });
        });
    });
});

// Get user orders
app.get('/api/orders/:user_id', (req, res) => {
    const userId = req.params.user_id;
    db.all(`
        SELECT o.*, oi.product_id, oi.quantity, oi.price, p.name as product_name, p.img as product_img
        FROM orders o
        JOIN order_items oi ON o.id = oi.order_id
        JOIN products p ON oi.product_id = p.id
        WHERE o.user_id = ?
        ORDER BY o.created_at DESC
    `, [userId], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Cancel order
app.put('/api/orders/:orderId/cancel', (req, res) => {
    const orderId = req.params.orderId;
    
    // First check if order exists and is not already cancelled
    db.get("SELECT status FROM orders WHERE id = ?", [orderId], (err, row) => {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        
        if (!row) {
            res.status(404).json({ success: false, message: 'Order not found' });
            return;
        }
        
        if (row.status === 'cancelled') {
            res.status(400).json({ success: false, message: 'Order is already cancelled' });
            return;
        }
        
        // Update order status to cancelled
        db.run("UPDATE orders SET status = 'cancelled' WHERE id = ?", [orderId], function(err) {
            if (err) {
                res.status(500).json({ success: false, error: err.message });
                return;
            }
            res.json({ success: true, message: 'Order cancelled successfully' });
        });
    });
});

// ===========================================
// ADMIN API ENDPOINTS
// ===========================================

// Admin login
app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    
    // Check for admin credentials (hardcoded for demo)
    const adminEmail = 'admin@sportnest.com';
    const adminPassword = 'admin123';
    
    if (email === adminEmail && password === adminPassword) {
        res.json({ 
            success: true, 
            admin: { 
                id: 1, 
                email: adminEmail, 
                name: 'Admin User',
                role: 'admin'
            } 
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
});

// Get dashboard statistics
app.get('/api/admin/stats', (req, res) => {
    const stats = {};
    
    // Get total users count
    db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        stats.totalUsers = row.count;
        
        // Get total orders count
        db.get("SELECT COUNT(*) as count FROM orders", (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            stats.totalOrders = row.count;
            
            // Get total revenue from completed payments
            db.get("SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'completed'", (err, row) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                stats.totalRevenue = row.total;
                
                // Get pending orders count
                db.get("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'", (err, row) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    stats.pendingOrders = row.count;
                    
                    // Get shipped orders count
                    db.get("SELECT COUNT(*) as count FROM orders WHERE status = 'shipped'", (err, row) => {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        stats.shippedOrders = row.count;
                        
                        // Get delivered orders count
                        db.get("SELECT COUNT(*) as count FROM orders WHERE status = 'delivered'", (err, row) => {
                            if (err) {
                                res.status(500).json({ error: err.message });
                                return;
                            }
                            stats.deliveredOrders = row.count;
                            
                            res.json(stats);
                        });
                    });
                });
            });
        });
    });
});

// Get all users for admin
app.get('/api/admin/users', (req, res) => {
    db.all("SELECT id, email, name, phone, address, city, state, pincode, created_at FROM users ORDER BY created_at ASC", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Update user
app.put('/api/admin/users/:id', (req, res) => {
    const userId = req.params.id;
    const { name, phone, address, city, state, pincode } = req.body;
    
    db.run(`UPDATE users SET name = ?, phone = ?, address = ?, city = ?, state = ?, pincode = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [name, phone, address, city, state, pincode, userId],
        function(err) {
            if (err) {
                res.status(500).json({ success: false, error: err.message });
                return;
            }
            res.json({ success: true, message: 'User updated successfully' });
        }
    );
});

// Delete user
app.delete('/api/admin/users/:id', (req, res) => {
    const userId = req.params.id;
    
    db.run("DELETE FROM users WHERE id = ?", [userId], function(err) {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        res.json({ success: true, message: 'User deleted successfully' });
    });
});

// Get all orders for admin
app.get('/api/admin/orders', (req, res) => {
    const status = req.query.status;
    let query = `
        SELECT o.*, u.name as user_name, u.email as user_email, 
               oi.product_id, COALESCE(oi.product_name, p.name) as product_name, 
               COALESCE(oi.product_image, p.img) as product_image, 
               oi.quantity, oi.price, oi.total_price
        FROM orders o 
        LEFT JOIN users u ON o.user_id = u.id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        ORDER BY o.created_at DESC
    `;
    
    if (status && status !== 'all') {
        query = `
            SELECT o.*, u.name as user_name, u.email as user_email,
                   oi.product_id, COALESCE(oi.product_name, p.name) as product_name, 
                   COALESCE(oi.product_image, p.img) as product_image, 
                   oi.quantity, oi.price, oi.total_price
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE o.status = ? 
            ORDER BY o.created_at DESC
        `;
    }
    
    if (status && status !== 'all') {
        db.all(query, [status], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    } else {
        db.all(query, (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    }
});

// Get order details with items
app.get('/api/admin/orders/:id', (req, res) => {
    const orderId = req.params.id;
    
    db.get(`
        SELECT o.*, u.name as user_name, u.email as user_email, u.phone as user_phone, u.address as user_address
        FROM orders o 
        LEFT JOIN users u ON o.user_id = u.id 
        WHERE o.id = ?
    `, [orderId], (err, order) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (!order) {
            res.status(404).json({ error: 'Order not found' });
            return;
        }
        
        db.all(`
            SELECT oi.*, p.img as product_image
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        `, [orderId], (err, items) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            
            db.get("SELECT * FROM payments WHERE order_id = ?", [orderId], (err, payment) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                
                res.json({ order, items, payment });
            });
        });
    });
});

// Update order status
app.put('/api/admin/orders/:id/status', (req, res) => {
    const orderId = req.params.id;
    const { status } = req.body;
    
    db.run("UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", [status, orderId], function(err) {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        res.json({ success: true, message: 'Order status updated successfully' });
    });
});

// Delete order
app.delete('/api/admin/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id);
    
    // First check if order exists
    db.get("SELECT id FROM orders WHERE id = ?", [orderId], function(err, order) {
        if (err) {
            res.status(500).json({ success: false, error: err.message });
            return;
        }
        
        if (!order) {
            res.status(404).json({ success: false, message: 'Order not found' });
            return;
        }
        
        // Delete order items first (foreign key constraint)
        db.run("DELETE FROM order_items WHERE order_id = ?", [orderId], function(err) {
            if (err) {
                res.status(500).json({ success: false, error: err.message });
                return;
            }
            
            // Then delete the order
            db.run("DELETE FROM orders WHERE id = ?", [orderId], function(err) {
                if (err) {
                    res.status(500).json({ success: false, error: err.message });
                    return;
                }
                res.json({ success: true, message: 'Order deleted successfully' });
            });
        });
    });
});

// Get all payments for admin
app.get('/api/admin/payments', (req, res) => {
    const status = req.query.status;
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;
    
    let query = `
        SELECT p.*, o.order_number, u.name as user_name, o.final_amount as order_amount
        FROM payments p
        LEFT JOIN orders o ON p.order_id = o.id
        LEFT JOIN users u ON p.user_id = u.id
        WHERE 1=1
    `;
    
    const params = [];
    
    if (status && status !== 'all') {
        query += " AND p.status = ?";
        params.push(status);
    }
    
    if (startDate) {
        query += " AND DATE(p.created_at) >= DATE(?)";
        params.push(startDate);
    }
    
    if (endDate) {
        query += " AND DATE(p.created_at) <= DATE(?)";
        params.push(endDate);
    }
    
    query += " ORDER BY p.created_at DESC";
    
    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get recent orders for dashboard
app.get('/api/admin/recent-orders', (req, res) => {
    db.all(`
        SELECT o.id, o.order_number, o.total_amount, o.final_amount, o.status, o.payment_status, o.created_at, u.name as user_name,
               oi.product_id, COALESCE(oi.product_name, p.name) as product_name, 
               COALESCE(oi.product_image, p.img) as product_image, 
               oi.quantity, oi.price, oi.total_price
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        ORDER BY o.created_at DESC
        LIMIT 10
    `, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// ========================================
// OFFER MANAGEMENT API
// ========================================

// Get all offers
app.get('/api/offers', (req, res) => {
    const offers = {};
    products.forEach(p => {
        offers[p.id] = { offer: p.offer || 0, mrp: p.mrp || 0 };
    });
    res.json(offers);
});

// Update offer for a product
app.put('/api/products/:id/offer', (req, res) => {
    const productId = parseInt(req.params.id);
    const { offer, mrp } = req.body;
    
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
    }
    
    if (offer !== undefined) {
        products[productIndex].offer = parseInt(offer);
    }
    if (mrp !== undefined) {
        products[productIndex].mrp = parseInt(mrp);
    }
    
    // Update in database if exists
    if (db) {
        db.run("UPDATE products SET offer = ?, mrp = ? WHERE id = ?", 
            [products[productIndex].offer, products[productIndex].mrp, productId], 
            function(err) {
                if (err) {
                    console.log('Database update error (may be normal):', err.message);
                }
            });
    }
    
    res.json({ success: true, product: products[productIndex] });
});

// Bulk update offers
app.post('/api/offers/bulk', (req, res) => {
    const { offers } = req.body; // Array of {id, offer, mrp}
    
    offers.forEach(item => {
        const productIndex = products.findIndex(p => p.id === item.id);
        if (productIndex !== -1) {
            if (item.offer !== undefined) {
                products[productIndex].offer = parseInt(item.offer);
            }
            if (item.mrp !== undefined) {
                products[productIndex].mrp = parseInt(item.mrp);
            }
        }
    });
    
    res.json({ success: true, message: 'Offers updated successfully' });
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});
