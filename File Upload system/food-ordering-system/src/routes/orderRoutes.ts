import { Router } from 'express';
import { createOrder, getOrders, modifyOrder, cancelOrder } from '../controllers/orderController';

const router = Router();

router.post('/', createOrder);        // POST /orders
router.get('/', getOrders);           // GET /orders
router.put('/:id', modifyOrder);      // PUT /orders/:id
router.delete('/:id', cancelOrder);   // DELETE /orders/:id

export default router;
