
import pool from '../config/database.js';

// Get all order details
export const getOrderDetails = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM order_details ORDER BY id'
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get order detail by ID
export const getOrderDetailById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM order_details WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Order detail not found'
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create order detail
export const createOrderDetail = async (req, res) => {
    try {
        const { order_id, product_id, quantity } = req.body;

        const result = await pool.query(
            `INSERT INTO order_details (order_id, product_id, quantity)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [order_id, product_id, quantity]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update order detail
export const updateOrderDetail = async (req, res) => {
    try {
        const { id } = req.params;
        const { order_id, product_id, quantity } = req.body;

        const result = await pool.query(
            `UPDATE order_details
             SET order_id = $1,
                 product_id = $2,
                 quantity = $3
             WHERE id = $4
             RETURNING *`,
            [order_id, product_id, quantity, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Order detail not found'
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete order detail
export const deleteOrderDetail = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM order_details WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Order detail not found'
            });
        }

        res.json({ message: 'Order detail deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
