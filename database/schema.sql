
-- 1. Customer
CREATE TABLE customers (
                           id SERIAL PRIMARY KEY,
                           name VARCHAR(100) NOT NULL,
                           email VARCHAR(100),
                           phone VARCHAR(20)
);

-- 2. Employee
CREATE TABLE employees (
                           id SERIAL PRIMARY KEY,
                           name VARCHAR(100) NOT NULL,
                           position VARCHAR(50),
                           salary DECIMAL(10, 2)
);

-- 3. Product
CREATE TABLE products (
                          id SERIAL PRIMARY KEY,
                          name VARCHAR(100) NOT NULL,
                          price DECIMAL(10, 2) NOT NULL,
                          quantity INT DEFAULT 0
);

-- 4. Order
CREATE TABLE orders (
                        id SERIAL PRIMARY KEY,
                        customer_id INT REFERENCES customers(id),
                        total_price DECIMAL(10, 2) DEFAULT 0,
                        order_date DATE DEFAULT CURRENT_DATE
);

-- 5. Order Details
CREATE TABLE order_details (
                               id SERIAL PRIMARY KEY,
                               order_id INT REFERENCES orders(id),
                               product_id INT REFERENCES products(id),
                               quantity INT NOT NULL
);
