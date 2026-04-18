import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  adminGetOrders,
  adminUpdateOrderStatus,
} from '../controllers/order.controller.js';
import { protect, requireAdmin } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/:id', protect, getOrderById);

router.get('/', protect, requireAdmin, adminGetOrders);
router.patch('/:id/status', protect, requireAdmin, adminUpdateOrderStatus);

export default router;
