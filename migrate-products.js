const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

console.log('=== Product Migration from script.js ===');

// Read script.js products array
let scriptContent = fs.readFileSync('./script.js', 'utf8');

// Extract products array (multi-line regex)
const productsMatch = scriptContent.match(/const products\s*=\s*\[(.*?)\];/s);
if (!productsMatch) {
    console.error('No products array found in script.js');
    process.exit(1);
}

const productsStr = productsMatch[1];
console.log(`Found products array: ${productsStr.split('\\n').length} lines`);

// Parse products (simple JSON-like parser for object literals)
const products = [];
const objRegex = /\{([^}]+)\}/g;
let match;
while ((match = objRegex.exec(productsStr)) !== null) {
    const objStr = `{${match[1]}}`;
    try {
        // Extract key:value pairs
        const fields = {};
        const fieldRegex = /(\w+):\s*["']([^"']+)["']|(\w+):\s*(\d+)/g;
        let fieldMatch;
        while ((fieldMatch = fieldRegex.exec(objStr)) !== null) {
            const key = fieldMatch[1] || fieldMatch[3];
            const value = fieldMatch[2] || fieldMatch[4];
            fields[key] = value;
        }
        if (fields.id) {
            products.push(fields);
        }
    } catch (e) {
        // Skip malformed objects
    }
}

console.log(`Parsed ${products.length} products`);

// Connect to DB
const db = new sqlite3.Database('./nivia_sports.db');

// Migration: UPSERT all products (idempotent)
const upsertStmt = db.prepare(`
    INSERT INTO products (id, name, category, price, img, description, brand, stock, images)
    VALUES (?, ?, ?, ?, ?, ?, ?, 999, ?)
    ON CONFLICT(id) DO UPDATE SET
        name=excluded.name,
        category=excluded.category,
        price=excluded.price,
        img=excluded.img,
        description=excluded.description,
        brand=excluded.brand,
        images=excluded.images,
        stock=999
`);

let inserted = 0, updated = 0;
products.forEach((product, i) => {
    const images = product.images ? JSON.stringify(JSON.parse(product.images)) : null;
    upsertStmt.run(
        parseInt(product.id),
        product.name || 'Unknown',
        product.category || 'unknown',
        parseInt(product.price) || 0,
        product.img || '',
        product.description || '',
        product.brand || 'Unknown',
        images
    , function(err) {
        if (err) {
            console.error(`Error ${i}:`, err.message);
        } else if (this.changes === 1) {
            inserted++;
        } else {
            updated++;
        }
    });
});

upsertStmt.finalize((err) => {
    if (err) console.error('Finalize error:', err);
    console.log(`Migration complete: ${inserted} inserted, ${updated} updated`);
    
    // Verify
    db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
        console.log(`Total products in DB: ${row.count}`);
        db.close();
        process.exit(0);
    });
});

