import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import menuRoutes from './routes/menuRoutes';
import orderRoutes from './routes/orderRoutes';

dotenv.config();

const PORT = parseInt(process.env.PORT || '3000', 10);
const APP_NAME = process.env.APP_NAME || 'Online Food Ordering System';

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(process.cwd(), 'public')));   // static webpage

// Routes
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', app: APP_NAME });
});
app.use('/menu', menuRoutes);
app.use('/orders', orderRoutes);

// 404 for unknown routes
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler (invalid JSON bodies, unexpected errors)
app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  if (err.status === 400) {
    return res.status(400).json({ error: 'Invalid request body' });
  }
  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start the server only when run directly (so tests can import `app`)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`${APP_NAME} is running on port ${PORT}`);
  });
}

export { app };
export default app;
