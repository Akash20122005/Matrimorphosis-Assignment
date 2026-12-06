import { Request, Response, NextFunction } from 'express';
import { getAllOrders, placeOrder, updateOrder, deleteOrder } from '../services/orderServices';

const isValidQuantity = (q: unknown): q is number =>
  typeof q === 'number' && Number.isInteger(q) && q > 0;

// POST /orders   body: { itemId, quantity }
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { itemId, quantity } = req.body || {};
    if (typeof itemId !== 'string' || itemId.trim() === '') {
      return res.status(400).json({ error: 'itemId is required' });
    }
    if (!isValidQuantity(quantity)) {
      return res.status(400).json({ error: 'quantity must be a positive whole number' });
    }

    const order = await placeOrder(itemId, quantity);
    if (!order) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

// GET /orders
export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await getAllOrders());
  } catch (err) {
    next(err);
  }
};

// PUT /orders/:id   body: { quantity }
export const modifyOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { quantity } = req.body || {};
    if (!isValidQuantity(quantity)) {
      return res.status(400).json({ error: 'quantity must be a positive whole number' });
    }

    const order = await updateOrder(req.params.id, quantity);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// DELETE /orders/:id
export const cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const deleted = await deleteOrder(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order cancelled successfully' });
  } catch (err) {
    next(err);
  }
};
