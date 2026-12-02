
import express from 'express';

import {
    getOrderDetails,
    getOrderDetailById,
    createOrderDetail,
    updateOrderDetail,
    deleteOrderDetail
} from '../controllers/orderDetailsController.js';

const router = express.Router();

router.get('/', getOrderDetails);
router.get('/:id', getOrderDetailById);
router.post('/', createOrderDetail);
router.put('/:id', updateOrderDetail);
router.delete('/:id', deleteOrderDetail);

export default router;
