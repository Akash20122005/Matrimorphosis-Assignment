import { Request, Response, NextFunction } from 'express';
import {
  getAllMenuItems,
  getMenuItemById,
  filterMenuByCategory
} from '../services/menuServices';

// GET /menu  and  GET /menu?category=veg
export const getMenu = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const items = category ? await filterMenuByCategory(category) : await getAllMenuItems();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

// GET /menu/:id
export const getMenuItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await getMenuItemById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};
