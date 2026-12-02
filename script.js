
const API_URL = '/api';

// Helper functions

async function apiRequest(url, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    const text = await response.text();
    const result = text ? JSON.parse(text) : {};

    if (!response.ok) {
        throw new Error(result.message || 'Request failed');
    }

    return result;
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

function showError(error) {
    alert(error.message);
}

async function deleteRecord(endpoint, id, loadFunction) {
    if (!confirm('Are you sure you want to delete this record?')) {
        return;
    }

    try {
        await apiRequest(`${API_URL}/${endpoint}/${id}`, 'DELETE');
        await loadFunction();
    } catch (error) {
        showError(error);
    }
}

// CUSTOMERS

async function loadCustomers() {
    try {
        const customers = await apiRequest(`${API_URL}/customers`);

        document.getElementById('customersTable').innerHTML =
            customers.map(customer => `
                <tr>
                    <td>${customer.id}</td>
                    <td>${escapeHTML(customer.name)}</td>
                    <td>${escapeHTML(customer.email)}</td>
                    <td>${escapeHTML(customer.phone)}</td>
                    <td>
                        <button class="edit-btn" onclick="editCustomer(${customer.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteRecord('customers', ${customer.id}, loadCustomers)">Delete</button>
                    </td>
                </tr>
            `).join('');
    } catch (error) {
        showError(error);
    }
}

async function addCustomer() {
    const name = prompt('Customer name:');
    if (!name) return;

    const email = prompt('Email:');
    const phone = prompt('Phone:');

    try {
        await apiRequest(`${API_URL}/customers`, 'POST', {
            name,
            email,
            phone
        });

        await loadCustomers();
    } catch (error) {
        showError(error);
    }
}

async function editCustomer(id) {
    try {
        const customer = await apiRequest(`${API_URL}/customers/${id}`);

        const name = prompt('Name:', customer.name);
        if (name === null || !name.trim()) return;

        const email = prompt('Email:', customer.email || '');
        if (email === null) return;

        const phone = prompt('Phone:', customer.phone || '');
        if (phone === null) return;

        await apiRequest(`${API_URL}/customers/${id}`, 'PUT', {
            name,
            email,
            phone
        });

        await loadCustomers();
    } catch (error) {
        showError(error);
    }
}

// EMPLOYEES

async function loadEmployees() {
    try {
        const employees = await apiRequest(`${API_URL}/employees`);

        document.getElementById('employeesTable').innerHTML =
            employees.map(employee => `
                <tr>
                    <td>${employee.id}</td>
                    <td>${escapeHTML(employee.name)}</td>
                    <td>${escapeHTML(employee.position)}</td>
                    <td>$${employee.salary ?? 0}</td>
                    <td>
                        <button class="edit-btn" onclick="editEmployee(${employee.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteRecord('employees', ${employee.id}, loadEmployees)">Delete</button>
                    </td>
                </tr>
            `).join('');
    } catch (error) {
        showError(error);
    }
}

async function addEmployee() {
    const name = prompt('Employee name:');
    if (!name) return;

    const position = prompt('Position:');
    if (position === null) return;

    const salary = prompt('Salary:');
    if (salary === null || salary.trim() === '' || !Number.isFinite(Number(salary))) return;

    try {
        await apiRequest(`${API_URL}/employees`, 'POST', {
            name,
            position,
            salary: Number(salary)
        });

        await loadEmployees();
    } catch (error) {
        showError(error);
    }
}

async function editEmployee(id) {
    try {
        const employee = await apiRequest(`${API_URL}/employees/${id}`);

        const name = prompt('Name:', employee.name);
        if (name === null || !name.trim()) return;

        const position = prompt('Position:', employee.position || '');
        if (position === null) return;

        const salary = prompt('Salary:', employee.salary);
        if (salary === null || salary.trim() === '' || !Number.isFinite(Number(salary))) return;

        await apiRequest(`${API_URL}/employees/${id}`, 'PUT', {
            name,
            position,
            salary: Number(salary)
        });

        await loadEmployees();
    } catch (error) {
        showError(error);
    }
}

// PRODUCTS

async function loadProducts() {
    try {
        const products = await apiRequest(`${API_URL}/products`);

        document.getElementById('productsTable').innerHTML =
            products.map(product => `
                <tr>
                    <td>${product.id}</td>
                    <td>${escapeHTML(product.name)}</td>
                    <td>$${product.price}</td>
                    <td>${product.quantity}</td>
                    <td>
                        <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteRecord('products', ${product.id}, loadProducts)">Delete</button>
                    </td>
                </tr>
            `).join('');
    } catch (error) {
        showError(error);
    }
}

async function addProduct() {
    const name = prompt('Product name:');
    if (!name) return;

    const price = prompt('Price:');
    if (price === null || price.trim() === '' || !Number.isFinite(Number(price))) return;

    const quantity = prompt('Quantity:');
    if (quantity === null || quantity.trim() === '' || !Number.isInteger(Number(quantity)) || Number(quantity) < 0) return;

    try {
        await apiRequest(`${API_URL}/products`, 'POST', {
            name,
            price: Number(price),
            quantity: Number(quantity)
        });

        await loadProducts();
    } catch (error) {
        showError(error);
    }
}

async function editProduct(id) {
    try {
        const product = await apiRequest(`${API_URL}/products/${id}`);

        const name = prompt('Name:', product.name);
        if (name === null || !name.trim()) return;

        const price = prompt('Price:', product.price);
        if (price === null || price.trim() === '' || !Number.isFinite(Number(price))) return;

        const quantity = prompt('Quantity:', product.quantity);
        if (quantity === null || quantity.trim() === '' || !Number.isInteger(Number(quantity)) || Number(quantity) < 0) return;

        await apiRequest(`${API_URL}/products/${id}`, 'PUT', {
            name,
            price: Number(price),
            quantity: Number(quantity)
        });

        await loadProducts();
    } catch (error) {
        showError(error);
    }
}

// ORDERS

async function loadOrders() {
    try {
        const orders = await apiRequest(`${API_URL}/orders`);

        document.getElementById('ordersTable').innerHTML =
            orders.map(order => `
                <tr>
                    <td>${order.id}</td>
                    <td>${order.customer_id}</td>
                    <td>$${order.total_price}</td>
                    <td>${new Date(order.order_date).toLocaleDateString()}</td>
                    <td>
                        <button class="edit-btn" onclick="editOrder(${order.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteRecord('orders', ${order.id}, loadOrders)">Delete</button>
                    </td>
                </tr>
            `).join('');
    } catch (error) {
        showError(error);
    }
}

async function addOrder() {
    const customer_id = prompt('Customer ID:');
    if (customer_id === null || !Number.isInteger(Number(customer_id)) || Number(customer_id) <= 0) return;

    const total_price = prompt('Total price:', '0');
    if (total_price === null || total_price.trim() === '' || !Number.isFinite(Number(total_price))) return;

    try {
        await apiRequest(`${API_URL}/orders`, 'POST', {
            customer_id: Number(customer_id),
            total_price: Number(total_price)
        });

        await loadOrders();
    } catch (error) {
        showError(error);
    }
}

async function editOrder(id) {
    try {
        const order = await apiRequest(`${API_URL}/orders/${id}`);

        const customer_id = prompt('Customer ID:', order.customer_id);
        if (customer_id === null || !Number.isInteger(Number(customer_id)) || Number(customer_id) <= 0) return;

        const total_price = prompt('Total price:', order.total_price);
        if (total_price === null || total_price.trim() === '' || !Number.isFinite(Number(total_price))) return;

        await apiRequest(`${API_URL}/orders/${id}`, 'PUT', {
            customer_id: Number(customer_id),
            total_price: Number(total_price)
        });

        await loadOrders();
    } catch (error) {
        showError(error);
    }
}

// ORDER DETAILS

async function loadOrderDetails() {
    try {
        const details = await apiRequest(`${API_URL}/orderDetails`);

        document.getElementById('orderDetailsTable').innerHTML =
            details.map(detail => `
                <tr>
                    <td>${detail.id}</td>
                    <td>${detail.order_id}</td>
                    <td>${detail.product_id}</td>
                    <td>${detail.quantity}</td>
                    <td>
                        <button class="edit-btn" onclick="editOrderDetail(${detail.id})">Edit</button>
                        <button class="delete-btn" onclick="deleteRecord('orderDetails', ${detail.id}, loadOrderDetails)">Delete</button>
                    </td>
                </tr>
            `).join('');
    } catch (error) {
        showError(error);
    }
}

async function addOrderDetail() {
    const order_id = prompt('Order ID:');
    if (order_id === null || !Number.isInteger(Number(order_id)) || Number(order_id) <= 0) return;

    const product_id = prompt('Product ID:');
    if (product_id === null || !Number.isInteger(Number(product_id)) || Number(product_id) <= 0) return;

    const quantity = prompt('Quantity:');
    if (quantity === null || !Number.isInteger(Number(quantity)) || Number(quantity) <= 0) return;

    try {
        await apiRequest(`${API_URL}/orderDetails`, 'POST', {
            order_id: Number(order_id),
            product_id: Number(product_id),
            quantity: Number(quantity)
        });

        await loadOrderDetails();
    } catch (error) {
        showError(error);
    }
}

async function editOrderDetail(id) {
    try {
        const detail = await apiRequest(`${API_URL}/orderDetails/${id}`);

        const order_id = prompt('Order ID:', detail.order_id);
        if (order_id === null || !Number.isInteger(Number(order_id)) || Number(order_id) <= 0) return;

        const product_id = prompt('Product ID:', detail.product_id);
        if (product_id === null || !Number.isInteger(Number(product_id)) || Number(product_id) <= 0) return;

        const quantity = prompt('Quantity:', detail.quantity);
        if (quantity === null || !Number.isInteger(Number(quantity)) || Number(quantity) <= 0) return;

        await apiRequest(`${API_URL}/orderDetails/${id}`, 'PUT', {
            order_id: Number(order_id),
            product_id: Number(product_id),
            quantity: Number(quantity)
        });

        await loadOrderDetails();
    } catch (error) {
        showError(error);
    }
}

// LOAD ALL TABLES

async function loadAllData() {
    await Promise.all([
        loadCustomers(),
        loadEmployees(),
        loadProducts(),
        loadOrders(),
        loadOrderDetails()
    ]);
}

loadAllData();
