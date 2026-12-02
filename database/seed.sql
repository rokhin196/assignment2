
-- 1. Customers
INSERT INTO customers (name, email, phone) VALUES
                                               ('John Smith', 'john@gmail.com', '123456789'),
                                               ('Alex Brown', 'alex@gmail.com', '987654321'),
                                               ('Emma Wilson', 'emma@gmail.com', '555123456'),
                                               ('David Miller', 'david@gmail.com', '777888999');

-- 2. Employees
INSERT INTO employees (name, position, salary) VALUES
                                                   ('Michael Johnson', 'Manager', 50000),
                                                   ('Anna Davis', 'Cashier', 30000),
                                                   ('Robert Wilson', 'Sales Assistant', 35000);

-- 3. Products
INSERT INTO products (name, price, quantity) VALUES
                                                 ('Laptop', 800, 10),
                                                 ('Mouse', 20, 50),
                                                 ('Keyboard', 40, 30),
                                                 ('Monitor', 200, 15),
                                                 ('Headphones', 60, 25);

-- 4. Orders
INSERT INTO orders (customer_id, total_price, order_date) VALUES
                                                              (1, 840, '2026-12-01'),
                                                              (2, 200, '2026-12-01'),
                                                              (3, 100, '2026-12-01');

-- 5. Order Details
INSERT INTO order_details (order_id, product_id, quantity) VALUES
                                                               (1, 1, 1),
                                                               (1, 2, 2),
                                                               (2, 4, 1),
                                                               (3, 3, 1),
                                                               (3, 2, 3);
