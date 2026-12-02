
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pool from './config/database.js';
import customerRoutes from './routes/customerRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import orderDetailsRoutes from './routes/orderDetailsRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/customers', customerRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/orderDetails', orderDetailsRoutes);

// Test route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'E-Commerce API is running!',
        status: 'success',
    });
});

pool.query('SELECT NOW()')
    .then((result) => {
        console.log('PostgreSQL connected successfully!');
        console.log('Database time:', result.rows[0].now);
    })
    .catch((error) => {
        console.error('PostgreSQL connection error:', error.message);
    });
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
