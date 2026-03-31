# Product Database Migration - TODO

## Current Status
- [x] Analyzed files (script.js, server.js, admin.js, checkout.html)
- [x] Confirmed plan with user

## Implementation Steps

### 1. Database Schema Update
- [x] Update server.js: ALTER products table ADD brand TEXT, stock INTEGER DEFAULT 999
- [x] Restart server.js → schema verified (brand, stock added)


### 2. Product Migration
- [x] Create migrate-products.js: parse script.js → INSERT/UPDATE products
- [x] Run `node migrate-products.js` → 99 products migrated
- [x] Verify: DB has 99 products; APIs working

### 3. Test Order Flow
- [ ] Add product to cart → checkout → payment → verify admin shows real data
- [ ] Test /api/products, /api/products/:id

### 4. Admin Dashboard Verification
- [ ] Check recent orders → shows images/names/qty/price/customer/status/date
- [ ] No more "Unknown Product"

### 5. Completion
- [ ] Update TODO.md with results
- [ ] attempt_completion

**Next: Update server.js schema**

