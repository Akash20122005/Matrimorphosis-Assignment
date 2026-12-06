import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../models/Order';
import { getMenuItemById } from './menuServices';
import { readJsonFile, writeJsonFile, runExclusive } from '../utils/fileHandler';

export const ORDERS_FILE = path.join(process.cwd(), 'src', 'data', 'orders.json');

const isValidQuantity = (quantity: unknown): quantity is number =>
  typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0;

/** totalPrice is always calculated dynamically: price x quantity (rounded to 2 decimals) */
const calculateTotalPrice = (price: number, quantity: number): number =>
  Math.round(price * quantity * 100) / 100;

const readOrders = (): Promise<Order[]> => readJsonFile<Order[]>(ORDERS_FILE, []);

/** Get all orders */
export const getAllOrders = async (): Promise<Order[]> => {
  return readOrders();
};

/** Place a new order. Returns null for an invalid itemId (or invalid quantity). */
export const placeOrder = async (
  itemId: string,
  quantity: number,
): Promise<Order | null> => {
  if (!isValidQuantity(quantity)) return null;

  const item = await getMenuItemById(itemId);
  if (!item) return null;

  return runExclusive(async () => {
    const orders = await readOrders();
    const order: Order = {
      orderId: uuidv4(),
      itemId: item.id,
      quantity,
      totalPrice: calculateTotalPrice(item.price, quantity)
    };
    orders.push(order);
    await writeJsonFile(ORDERS_FILE, orders);
    return order;
  });
};

/** Update an order's quantity and recalculate totalPrice. Returns null for an invalid orderId. */
export const updateOrder = async (
  orderId: string,
  quantity: number,
): Promise<Order | null> => {
  if (!isValidQuantity(quantity)) return null;

  return runExclusive(async () => {
    const orders = await readOrders();
    const order = orders.find(o => o.orderId === orderId);
    if (!order) return null;

    const item = await getMenuItemById(order.itemId);
    if (!item) return null;

    order.quantity = quantity;
    order.totalPrice = calculateTotalPrice(item.price, quantity);
    await writeJsonFile(ORDERS_FILE, orders);
    return order;
  });
};

/** Cancel (delete) an order. Returns true if deleted, false for an invalid orderId. */
export const deleteOrder = async (orderId: string): Promise<boolean> => {
  return runExclusive(async () => {
    const orders = await readOrders();
    const remaining = orders.filter(o => o.orderId !== orderId);
    if (remaining.length === orders.length) return false;

    await writeJsonFile(ORDERS_FILE, remaining);
    return true;
  });
};
