import path from 'path';
import { MenuItem } from '../models/MenuItem';
import { readJsonFile } from '../utils/fileHandler';

export const MENU_FILE = path.join(process.cwd(), 'src', 'data', 'menu.json');

/** Get all menu items */
export const getAllMenuItems = async (): Promise<MenuItem[]> => {
  return readJsonFile<MenuItem[]>(MENU_FILE, []);
};

/** Get one menu item by id (undefined if it does not exist) */
export const getMenuItemById = async (
  id: string,
): Promise<MenuItem | undefined> => {
  const items = await getAllMenuItems();
  return items.find(item => item.id === id);
};

/** Filter menu items by category (case-insensitive, e.g. "veg", "non-veg", "beverages") */
export const filterMenuByCategory = async (
  category: string,
): Promise<MenuItem[]> => {
  const wanted = String(category).trim().toLowerCase();
  const items = await getAllMenuItems();
  return items.filter(item => item.category.toLowerCase() === wanted);
};
