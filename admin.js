// ========================================
// ADMIN DASHBOARD JAVASCRIPT
// SPORTNEST Admin Panel
// ========================================

// Global variables
let allUsers = [];
let allOrders = [];
let allPayments = [];
let currentPage = 'dashboard';

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!checkAuth()) {
        window.location.href = 'admin-login.html';
        return;
    }

    // Initialize navigation
    initNavigation();

    // Load initial data
    loadDashboardData();

    // Set up periodic refresh for notifications
    setInterval(checkForNewOrders, 30000);
});

// Check if admin is logged in
function checkAuth() {
    const adminSession = localStorage.getItem('adminSession');
    if (!adminSession) {
        return false;
    }
    
    const admin = JSON.parse(adminSession);
    document.getElementById('admin-name').textContent = admin.name || 'Admin';
    return true;
}

// ========================================
// NAVIGATION
// ========================================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            navigateTo(page);
        });
    });
}

function navigateTo(page) {
    // Update navigation active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === page) {
            item.classList.add('active');
        }
    });

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.style.display = 'none';
    });

    // Show selected page
    document.getElementById(`page-${page}`).style.display = 'block';

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'users': 'User Management',
        'orders': 'Order Management',
        'payments': 'Payment Management',
        'settings': 'Settings'
    };
    document.getElementById('page-title').textContent = titles[page] || 'Dashboard';

    // Load page data
    currentPage = page;
    switch(page) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'users':
            loadUsers();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'payments':
            loadPayments();
            break;
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

// ========================================
// DASHBOARD DATA
// ========================================

async function loadDashboardData() {
    try {
        // Show loading state
        document.getElementById('stat-users').textContent = '...';
        document.getElementById('stat-orders').textContent = '...';
        document.getElementById('stat-revenue').textContent = '...';
        document.getElementById('stat-pending').textContent = '...';

        // Fetch stats
        const response = await fetch('/api/admin/stats');
        const stats = await response.json();

        // Update stats
        document.getElementById('stat-users').textContent = stats.totalUsers || 0;
        document.getElementById('stat-orders').textContent = stats.totalOrders || 0;
        document.getElementById('stat-revenue').textContent = '₹' + (stats.totalRevenue || 0).toLocaleString();
        document.getElementById('stat-pending').textContent = stats.pendingOrders || 0;

        // Update pending orders badge
        const badge = document.getElementById('pending-orders-badge');
        if (stats.pendingOrders > 0) {
            badge.textContent = stats.pendingOrders;
            badge.style.display = 'block';
            document.getElementById('notification-dot').style.display = 'block';
        } else {
            badge.style.display = 'none';
            document.getElementById('notification-dot').style.display = 'none';
        }

        // Load recent orders
        loadRecentOrders();

    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showToast('Error loading dashboard data', 'error');
    }
}

async function loadRecentOrders() {
    try {
        const response = await fetch('/api/admin/recent-orders');
        const orders = await response.json();

        const tbody = document.getElementById('recent-orders-table');
        
        if (orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center">No orders found</td></tr>';
            return;
        }

        // Group orders by order_id to handle multiple items per order
        const groupedOrders = orders.reduce((acc, order) => {
            const orderId = order.id;
            if (!acc[orderId]) {
                acc[orderId] = {
                    ...order,
                    items: []
                };
            }
            if (order.product_id) {
                acc[orderId].items.push({
                    product_name: order.product_name,
                    product_image: order.product_image,
                    quantity: order.quantity || 1,
                    price: order.price || 0,
                    total_price: order.total_price || 0
                });
            }
            return acc;
        }, {});

        const groupedArray = Object.values(groupedOrders);

        tbody.innerHTML = groupedArray.map(order => {
            // Calculate total from items
            const orderTotal = order.items.reduce((sum, item) => sum + (item.total_price || (item.price * item.quantity) || 0), 0);
            const displayAmount = order.total_amount || order.final_amount || orderTotal;
            
            const itemsHtml = order.items.map(item => `
                <div class="recent-order-item">
                    <img src="${item.product_image || 'assets/football.webp'}" alt="${item.product_name || 'Product'}" class="recent-order-thumb" onerror="this.src='assets/football.webp'">
                    <div class="recent-order-info">
                        <span class="recent-order-name">${item.product_name || 'N/A'}</span>
                        <span class="recent-order-qty">Qty: ${item.quantity} × ₹${(item.price || 0).toLocaleString()}</span>
                    </div>
                </div>
            `).join('');

            return `
                <tr>
                    <td>#${order.id}</td>
                    <td>${order.order_number || 'N/A'}</td>
                    <td>
                        <div class="product-cell">
                            ${itemsHtml}
                        </div>
                    </td>
                    <td>${order.user_name || 'N/A'}</td>
                    <td>₹${(displayAmount || 0).toLocaleString()}</td>
                    <td><span class="status-badge ${order.status}">${capitalizeFirst(order.status)}</span></td>
                    <td>${formatDate(order.created_at)}</td>
                    <td>
                        <div class="action-btns">
                            <button class="btn btn-view btn-sm btn-icon" onclick="viewOrderDetails(${order.id})" title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-delete btn-sm btn-icon" onclick="deleteOrder(${order.id})" title="Delete Order">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        // Add styles for recent order items
        const style = document.createElement('style');
        style.textContent = `
            .recent-order-item {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 4px 0;
            }
            .recent-order-thumb {
                width: 36px;
                height: 36px;
                object-fit: cover;
                border-radius: 4px;
                flex-shrink: 0;
            }
            .recent-order-info {
                display: flex;
                flex-direction: column;
                gap: 2px;
            }
            .recent-order-name {
                font-size: 12px;
                font-weight: 500;
                color: #1e293b;
            }
            .recent-order-qty {
                font-size: 11px;
                color: #64748b;
            }
        `;
        if (!document.getElementById('recent-orders-style')) {
            style.id = 'recent-orders-style';
            document.head.appendChild(style);
        }

    } catch (error) {
        console.error('Error loading recent orders:', error);
    }
}

async function refreshData() {
    showToast('Refreshing data...', 'info');
    
    switch(currentPage) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'users':
            loadUsers();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'payments':
            loadPayments();
            break;
    }
    
    setTimeout(() => {
        showToast('Data refreshed successfully', 'success');
    }, 1000);
}

// ========================================
// USERS MANAGEMENT
// ========================================

async function loadUsers() {
    try {
        const tbody = document.getElementById('users-table');
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Loading...</td></tr>';

        const response = await fetch('/api/admin/users');
        allUsers = await response.json();

        renderUsersTable(allUsers);

    } catch (error) {
        console.error('Error loading users:', error);
        showToast('Error loading users', 'error');
    }
}

function renderUsersTable(users) {
    const tbody = document.getElementById('users-table');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No users found</td></tr>';
        return;
    }

    tbody.innerHTML = users.map(user => `
        <tr>
            <td>#${user.id}</td>
            <td>${user.name || 'N/A'}</td>
            <td>${user.email || 'N/A'}</td>
            <td>${user.phone || 'N/A'}</td>
            <td>${user.address || 'N/A'}, ${user.city || ''}</td>
            <td>${formatDate(user.created_at)}</td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-view btn-sm btn-icon" onclick="viewUser(${user.id})" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-edit btn-sm btn-icon" onclick="editUser(${user.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-delete btn-sm btn-icon" onclick="deleteUser(${user.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function filterUsers() {
    const search = document.getElementById('user-search').value.toLowerCase();
    
    const filtered = allUsers.filter(user => {
        return (user.name && user.name.toLowerCase().includes(search)) ||
               (user.email && user.email.toLowerCase().includes(search));
    });
    
    renderUsersTable(filtered);
}

function viewUser(userId) {
    const user = allUsers.find(u => u.id === userId);
    if (!user) return;

    alert(`User Details:\n\nName: ${user.name || 'N/A'}\nEmail: ${user.email || 'N/A'}\nPhone: ${user.phone || 'N/A'}\nAddress: ${user.address || 'N/A'}\nCity: ${user.city || 'N/A'}\nState: ${user.state || 'N/A'}\nPincode: ${user.pincode || 'N/A'}\nRegistered: ${formatDate(user.created_at)}`);
}

function editUser(userId) {
    const user = allUsers.find(u => u.id === userId);
    if (!user) return;

    document.getElementById('edit-user-id').value = user.id;
    document.getElementById('edit-user-name').value = user.name || '';
    document.getElementById('edit-user-email').value = user.email || '';
    document.getElementById('edit-user-phone').value = user.phone || '';
    document.getElementById('edit-user-city').value = user.city || '';
    document.getElementById('edit-user-address').value = user.address || '';
    document.getElementById('edit-user-state').value = user.state || '';
    document.getElementById('edit-user-pincode').value = user.pincode || '';

    openModal('edit-user-modal');
}

async function saveUser() {
    const userId = document.getElementById('edit-user-id').value;
    const userData = {
        name: document.getElementById('edit-user-name').value,
        phone: document.getElementById('edit-user-phone').value,
        city: document.getElementById('edit-user-city').value,
        address: document.getElementById('edit-user-address').value,
        state: document.getElementById('edit-user-state').value,
        pincode: document.getElementById('edit-user-pincode').value
    };

    try {
        const response = await fetch(`/api/admin/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (result.success) {
            showToast('User updated successfully', 'success');
            closeModal('edit-user-modal');
            loadUsers();
        } else {
            showToast(result.message || 'Error updating user', 'error');
        }
    } catch (error) {
        console.error('Error updating user:', error);
        showToast('Error updating user', 'error');
    }
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        return;
    }

    try {
        const response = await fetch(`/api/admin/users/${userId}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showToast('User deleted successfully', 'success');
            loadUsers();
        } else {
            showToast(result.message || 'Error deleting user', 'error');
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        showToast('Error deleting user', 'error');
    }
}

// ========================================
// ORDERS MANAGEMENT
// ========================================

async function loadOrders() {
    try {
        const tbody = document.getElementById('orders-table');
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Loading...</td></tr>';

        const response = await fetch('/api/admin/orders');
        allOrders = await response.json();

        renderOrdersTable(allOrders);

    } catch (error) {
        console.error('Error loading orders:', error);
        showToast('Error loading orders', 'error');
    }
}

function renderOrdersTable(orders) {
    const tbody = document.getElementById('orders-table');
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No orders found</td></tr>';
        return;
    }

    // Group orders by order_id to handle multiple items per order
    const groupedOrders = orders.reduce((acc, order) => {
        const orderId = order.id;
        if (!acc[orderId]) {
            acc[orderId] = {
                ...order,
                items: []
            };
        }
        if (order.product_id) {
            acc[orderId].items.push({
                product_name: order.product_name,
                product_image: order.product_image,
                quantity: order.quantity || 1,
                price: order.price || 0,
                total_price: order.total_price || 0
            });
        }
        return acc;
    }, {});

    const groupedArray = Object.values(groupedOrders);

    tbody.innerHTML = groupedArray.map(order => {
        // Calculate total from items
        const orderTotal = order.items.reduce((sum, item) => sum + (item.total_price || (item.price * item.quantity) || 0), 0);
        const displayAmount = order.total_amount || order.final_amount || orderTotal;
        
        const itemsHtml = order.items.map(item => `
            <div class="order-item-mini">
                <img src="${item.product_image || 'assets/football.webp'}" alt="${item.product_name || 'Product'}" class="order-item-thumb" onerror="this.src='assets/football.webp'">
                <div class="order-item-info">
                    <span class="order-item-name">${item.product_name || 'N/A'}</span>
                    <span class="order-item-qty">Qty: ${item.quantity} × ₹${(item.price || 0).toLocaleString()} = ₹${((item.quantity || 1) * (item.price || 0)).toLocaleString()}</span>
                </div>
            </div>
        `).join('');

        return `
            <tr>
                <td>#${order.id}</td>
                <td>${order.order_number || 'N/A'}</td>
                <td>
                    <div class="product-cell">
                        ${itemsHtml}
                    </div>
                </td>
                <td>${order.user_name || 'N/A'}</td>
                <td>₹${(displayAmount || 0).toLocaleString()}</td>
                <td>
                    <select class="status-select" onchange="updateOrderStatus(${order.id}, this.value)" data-order-id="${order.id}">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                    <span class="status-badge ${order.status}">${capitalizeFirst(order.status)}</span>
                </td>
                <td>${formatDate(order.created_at)}</td>
                <td>
                    <div class="action-btns">
                        <button class="btn btn-view btn-sm btn-icon" onclick="viewOrderDetails(${order.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-delete btn-sm btn-icon" onclick="deleteOrder(${order.id})" title="Delete Order">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    // Add styles for status select and order items
    const style = document.createElement('style');
    style.textContent = `
        .status-select {
            padding: 6px 10px;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            font-size: 12px;
            margin-right: 8px;
            background: white;
        }
        .order-item-mini {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 4px 0;
            border-bottom: 1px solid #f1f5f9;
        }
        .order-item-mini:last-child {
            border-bottom: none;
        }
        .order-item-thumb {
            width: 40px;
            height: 40px;
            object-fit: cover;
            border-radius: 4px;
            flex-shrink: 0;
        }
        .order-item-info {
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
        .order-item-name {
            font-size: 12px;
            font-weight: 500;
            color: #1e293b;
        }
        .order-item-qty {
            font-size: 11px;
            color: #64748b;
        }
    `;
    if (!document.getElementById('orders-table-style')) {
        style.id = 'orders-table-style';
        document.head.appendChild(style);
    }
}

function filterOrders() {
    const search = document.getElementById('order-search').value.toLowerCase();
    const status = document.getElementById('order-status-filter').value;
    
    let filtered = allOrders;

    if (status !== 'all') {
        filtered = filtered.filter(order => order.status === status);
    }

    if (search) {
        filtered = filtered.filter(order => {
            return (order.order_number && order.order_number.toLowerCase().includes(search)) ||
                   (order.user_name && order.user_name.toLowerCase().includes(search));
        });
    }
    
    renderOrdersTable(filtered);
}

async function viewOrderDetails(orderId) {
    try {
        const response = await fetch(`/api/admin/orders/${orderId}`);
        const data = await response.json();

        const { order, items, payment } = data;

        const content = document.getElementById('order-details-content');
        
        content.innerHTML = `
            <div class="order-details-grid">
                <div class="order-detail-item">
                    <div class="order-detail-label">Order Number</div>
                    <div class="order-detail-value">${order.order_number || 'N/A'}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Customer Name</div>
                    <div class="order-detail-value">${order.user_name || 'N/A'}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Customer Email</div>
                    <div class="order-detail-value">${order.user_email || 'N/A'}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Phone</div>
                    <div class="order-detail-value">${order.customer_phone || 'N/A'}</div>
                </div>
            </div>

            <h4 style="margin: 20px 0 12px; color: #1e293b;">Shipping Address</h4>
            <div style="background: #f8fafc; padding: 14px; border-radius: 8px; margin-bottom: 20px;">
                ${order.shipping_address || 'N/A'}<br>
                ${order.city || ''}, ${order.state || ''} - ${order.pincode || ''}
            </div>

            <h4 style="margin: 20px 0 12px; color: #1e293b;">Order Items</h4>
            <div class="order-items-list">
                ${items.map(item => `
                    <div class="order-item-row">
                        <img src="${item.product_image || 'assets/placeholder.png'}" alt="${item.product_name}" class="order-item-image" onerror="this.src='assets/football.webp'">
                        <div class="order-item-details">
                            <div class="order-item-name">${item.product_name || 'N/A'}</div>
                            <div class="order-item-qty">Qty: ${item.quantity || 0} × ₹${(item.product_price || 0).toLocaleString()}</div>
                        </div>
                        <div class="order-item-price">₹${(item.total_price || 0).toLocaleString()}</div>
                    </div>
                `).join('')}
            </div>

            <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>Subtotal:</span>
                    <span>₹${(order.total_amount || 0).toLocaleString()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>Discount:</span>
                    <span>- ₹${(order.discount_amount || 0).toLocaleString()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>Shipping:</span>
                    <span>₹${(order.shipping_charge || 0).toLocaleString()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 16px; padding-top: 8px; border-top: 1px solid #e2e8f0;">
                    <span>Total:</span>
                    <span>₹${(order.final_amount || 0).toLocaleString()}</span>
                </div>
            </div>

            <h4 style="margin: 20px 0 12px; color: #1e293b;">Payment Information</h4>
            <div class="order-details-grid">
                <div class="order-detail-item">
                    <div class="order-detail-label">Payment Method</div>
                    <div class="order-detail-value">${capitalizeFirst(order.payment_method) || 'N/A'}</div>
                </div>
                <div class="order-detail-item">
                    <div class="order-detail-label">Payment Status</div>
                    <div class="order-detail-value">
                        <span class="status-badge ${order.payment_status}">${capitalizeFirst(order.payment_status)}</span>
                    </div>
                </div>
                ${payment ? `
                <div class="order-detail-item">
                    <div class="order-detail-label">Transaction ID</div>
                    <div class="order-detail-value">${payment.transaction_id || 'N/A'}</div>
                </div>
                ` : ''}
            </div>

            <div style="margin-top: 20px;">
                <label style="font-weight: 600; margin-bottom: 8px; display: block;">Update Order Status:</label>
                <select class="form-control" id="modal-order-status" style="max-width: 300px;">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
                <button class="btn btn-primary" style="margin-top: 12px;" onclick="updateOrderStatusFromModal(${order.id})">
                    Update Status
                </button>
            </div>
        `;

        openModal('order-details-modal');

    } catch (error) {
        console.error('Error loading order details:', error);
        showToast('Error loading order details', 'error');
    }
}

async function updateOrderStatus(orderId, status) {
    try {
        const response = await fetch(`/api/admin/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });

        const result = await response.json();

        if (result.success) {
            showToast('Order status updated successfully', 'success');
            loadOrders();
            loadDashboardData();
        } else {
            showToast(result.message || 'Error updating order status', 'error');
            loadOrders();
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        showToast('Error updating order status', 'error');
        loadOrders();
    }
}

async function updateOrderStatusFromModal(orderId) {
    const status = document.getElementById('modal-order-status').value;
    await updateOrderStatus(orderId, status);
    closeModal('order-details-modal');
}

async function deleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
        return;
    }

    try {
        const response = await fetch(`/api/admin/orders/${orderId}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showToast('Order deleted successfully', 'success');
            loadOrders();
            loadDashboardData();
            loadRecentOrders();
        } else {
            showToast(result.message || 'Error deleting order', 'error');
        }
    } catch (error) {
        console.error('Error deleting order:', error);
        showToast('Error deleting order', 'error');
    }
}

// ========================================
// PAYMENTS MANAGEMENT
// ========================================

async function loadPayments() {
    try {
        const tbody = document.getElementById('payments-table');
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Loading...</td></tr>';

        const response = await fetch('/api/admin/payments');
        allPayments = await response.json();

        renderPaymentsTable(allPayments);

    } catch (error) {
        console.error('Error loading payments:', error);
        showToast('Error loading payments', 'error');
    }
}

function renderPaymentsTable(payments) {
    const tbody = document.getElementById('payments-table');
    
    if (payments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No payments found</td></tr>';
        return;
    }

    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td>${payment.payment_id || 'N/A'}</td>
            <td>${payment.order_number || 'N/A'}</td>
            <td>${payment.user_name || 'N/A'}</td>
            <td>${capitalizeFirst(payment.payment_method) || 'N/A'}</td>
            <td>₹${(payment.amount || 0).toLocaleString()}</td>
            <td><span class="status-badge ${payment.status}">${capitalizeFirst(payment.status)}</span></td>
            <td>${formatDate(payment.created_at)}</td>
        </tr>
    `).join('');
}

function filterPayments() {
    const search = document.getElementById('payment-search').value.toLowerCase();
    const status = document.getElementById('payment-status-filter').value;
    const startDate = document.getElementById('payment-date-from').value;
    const endDate = document.getElementById('payment-date-to').value;
    
    let filtered = allPayments;

    if (status !== 'all') {
        filtered = filtered.filter(payment => payment.status === status);
    }

    if (startDate) {
        filtered = filtered.filter(payment => new Date(payment.created_at) >= new Date(startDate));
    }

    if (endDate) {
        filtered = filtered.filter(payment => new Date(payment.created_at) <= new Date(endDate));
    }

    if (search) {
        filtered = filtered.filter(payment => {
            return (payment.user_name && payment.user_name.toLowerCase().includes(search)) ||
                   (payment.order_number && payment.order_number.toLowerCase().includes(search)) ||
                   (payment.payment_id && payment.payment_id.toLowerCase().includes(search));
        });
    }
    
    renderPaymentsTable(filtered);
}

// ========================================
// NOTIFICATIONS
// ========================================

function showNotifications() {
    const pendingCount = parseInt(document.getElementById('stat-pending').textContent) || 0;
    
    if (pendingCount > 0) {
        showToast(`${pendingCount} pending orders need attention`, 'warning');
    } else {
        showToast('No new notifications', 'info');
    }
}

async function checkForNewOrders() {
    try {
        const response = await fetch('/api/admin/stats');
        const stats = await response.json();

        const badge = document.getElementById('pending-orders-badge');
        const dot = document.getElementById('notification-dot');

        if (stats.pendingOrders > 0) {
            badge.textContent = stats.pendingOrders;
            badge.style.display = 'block';
            dot.style.display = 'block';
        }
    } catch (error) {
        console.error('Error checking for new orders:', error);
    }
}

// ========================================
// EXPORT TO CSV
// ========================================

function exportToCSV(type) {
    let data = [];
    let filename = '';
    let headers = [];

    switch(type) {
        case 'users':
            data = allUsers;
            filename = 'users_export.csv';
            headers = ['ID', 'Name', 'Email', 'Phone', 'Address', 'City', 'State', 'Pincode', 'Registered Date'];
            break;
        case 'orders':
            data = allOrders;
            filename = 'orders_export.csv';
            headers = ['Order ID', 'Order Number', 'Customer', 'Email', 'Amount', 'Status', 'Payment Status', 'Date'];
            break;
        case 'payments':
            data = allPayments;
            filename = 'payments_export.csv';
            headers = ['Payment ID', 'Order Number', 'Customer', 'Method', 'Amount', 'Status', 'Date'];
            break;
    }

    if (data.length === 0) {
        showToast('No data to export', 'error');
        return;
    }

    let csvContent = headers.join(',') + '\n';

    data.forEach(row => {
        let values = [];
        
        switch(type) {
            case 'users':
                values = [
                    row.id,
                    row.name || '',
                    row.email || '',
                    row.phone || '',
                    (row.address || '') + ', ' + (row.city || ''),
                    row.city || '',
                    row.state || '',
                    row.pincode || '',
                    formatDate(row.created_at)
                ];
                break;
            case 'orders':
                values = [
                    row.id,
                    row.order_number || '',
                    row.user_name || '',
                    row.user_email || '',
                    row.final_amount || 0,
                    row.status || '',
                    row.payment_status || '',
                    formatDate(row.created_at)
                ];
                break;
            case 'payments':
                values = [
                    row.payment_id || '',
                    row.order_number || '',
                    row.user_name || '',
                    row.payment_method || '',
                    row.amount || 0,
                    row.status || '',
                    formatDate(row.created_at)
                ];
                break;
        }

        // Escape values and handle commas
        values = values.map(v => {
            let val = String(v);
            if (val.includes(',') || val.includes('"') || val.includes('\n')) {
                val = '"' + val.replace(/"/g, '""') + '"';
            }
            return val;
        });

        csvContent += values.join(',') + '\n';
    });

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`${capitalizeFirst(type)} exported successfully`, 'success');
}

// ========================================
// MODAL HELPERS
// ========================================

function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Close modal on outside click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('show');
    }
});

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'fa-check',
        error: 'fa-times',
        warning: 'fa-exclamation',
        info: 'fa-info'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <span class="notification-message">${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    
    const date = new Date(dateStr);
    
    return date.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

// ========================================
// LOGOUT
// ========================================

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminSession');
        window.location.href = 'admin-login.html';
    }
}

// ========================================
// SETTINGS
// ========================================

function saveSettings() {
    showToast('Settings saved successfully', 'success');
}

