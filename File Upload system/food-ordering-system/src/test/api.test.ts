import request from 'supertest';
import { promises as fs } from 'fs';
import { app } from '../server';
import { ORDERS_FILE } from '../services/orderServices';

describe('API', () => {
  let original: string;
  beforeEach(async () => { original = await fs.readFile(ORDERS_FILE, 'utf-8'); });
  afterEach(async () => { await fs.writeFile(ORDERS_FILE, original, 'utf-8'); });

  test('GET /health', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('GET /menu returns all items', async () => {
    const res = await request(app).get('/menu');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /menu/F101 and unknown id', async () => {
    expect((await request(app).get('/menu/F101')).body.id).toBe('F101');
    expect((await request(app).get('/menu/NOPE')).status).toBe(404);
  });

  test('GET /menu?category=veg filters', async () => {
    const res = await request(app).get('/menu?category=veg');
    expect(res.status).toBe(200);
    res.body.forEach((i: any) => expect(i.category).toBe('veg'));
  });

  test('POST, PUT, DELETE /orders flow', async () => {
    const created = await request(app).post('/orders').send({ itemId: 'F101', quantity: 2 });
    expect(created.status).toBe(201);
    expect(created.body.totalPrice).toBe(240);

    const updated = await request(app).put(`/orders/${created.body.orderId}`).send({ quantity: 3 });
    expect(updated.status).toBe(200);
    expect(updated.body.totalPrice).toBe(360);

    expect((await request(app).get('/orders')).status).toBe(200);

    const deleted = await request(app).delete(`/orders/${created.body.orderId}`);
    expect(deleted.status).toBe(200);
    expect((await request(app).delete(`/orders/${created.body.orderId}`)).status).toBe(404);
  });

  test('POST /orders validation', async () => {
    expect((await request(app).post('/orders').send({ itemId: 'F101', quantity: 0 })).status).toBe(400);
    expect((await request(app).post('/orders').send({ itemId: 'NOPE', quantity: 1 })).status).toBe(404);
  });

  test('static page is served', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Online Food Ordering');
  });
});
