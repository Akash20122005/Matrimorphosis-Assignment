import { promises as fs } from 'fs';
import { getAllOrders, placeOrder, updateOrder, deleteOrder, ORDERS_FILE } from '../services/orderServices';
import { getMenuItemById } from '../services/menuServices';

describe('orderServices', () => {
  let original: string;

  // keep orders.json unchanged by the tests
  beforeEach(async () => {
    original = await fs.readFile(ORDERS_FILE, 'utf-8');
  });
  afterEach(async () => {
    await fs.writeFile(ORDERS_FILE, original, 'utf-8');
  });

  test('getAllOrders returns an array', async () => {
    const orders = await getAllOrders();
    expect(Array.isArray(orders)).toBe(true);
  });

  test('placeOrder creates an order with a dynamically calculated totalPrice', async () => {
    const item = await getMenuItemById('F101');
    const order = await placeOrder('F101', 3);
    expect(order).not.toBeNull();
    expect(order!.itemId).toBe('F101');
    expect(order!.quantity).toBe(3);
    expect(order!.totalPrice).toBe(item!.price * 3);
    expect(Object.keys(order!).sort()).toEqual(['itemId', 'orderId', 'quantity', 'totalPrice']);
  });

  test('placeOrder generates a uuid orderId', async () => {
    const order = await placeOrder('F102', 1);
    expect(order!.orderId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  test('placeOrder persists the order to orders.json', async () => {
    const before = (await getAllOrders()).length;
    const order = await placeOrder('F103', 2);
    const stored = JSON.parse(await fs.readFile(ORDERS_FILE, 'utf-8'));
    expect(stored).toHaveLength(before + 1);
    expect(stored.find((o: any) => o.orderId === order!.orderId)).toEqual(order);
  });

  test('placeOrder returns null for an invalid itemId', async () => {
    expect(await placeOrder('INVALID', 1)).toBeNull();
  });

  test('placeOrder returns null for an invalid quantity', async () => {
    expect(await placeOrder('F101', 0)).toBeNull();
    expect(await placeOrder('F101', -2)).toBeNull();
    expect(await placeOrder('F101', 1.5)).toBeNull();
  });

  test('updateOrder changes the quantity and recalculates totalPrice', async () => {
    const created = await placeOrder('F102', 1);
    const item = await getMenuItemById('F102');
    const updated = await updateOrder(created!.orderId, 4);
    expect(updated!.quantity).toBe(4);
    expect(updated!.totalPrice).toBe(item!.price * 4);
    const stored = JSON.parse(await fs.readFile(ORDERS_FILE, 'utf-8'));
    expect(stored.find((o: any) => o.orderId === created!.orderId).totalPrice).toBe(item!.price * 4);
  });

  test('updateOrder returns null for an invalid orderId', async () => {
    expect(await updateOrder('no-such-order', 2)).toBeNull();
  });

  test('deleteOrder removes the order and returns true', async () => {
    const created = await placeOrder('F105', 1);
    expect(await deleteOrder(created!.orderId)).toBe(true);
    const orders = await getAllOrders();
    expect(orders.find(o => o.orderId === created!.orderId)).toBeUndefined();
  });

  test('deleteOrder returns false for an invalid orderId', async () => {
    expect(await deleteOrder('no-such-order')).toBe(false);
  });

  test('concurrent orders are all saved', async () => {
    const before = (await getAllOrders()).length;
    await Promise.all([placeOrder('F101', 1), placeOrder('F102', 1), placeOrder('F103', 1)]);
    expect((await getAllOrders()).length).toBe(before + 3);
  });
});
