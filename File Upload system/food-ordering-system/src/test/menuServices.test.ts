import {
  getAllMenuItems,
  getMenuItemById,
  filterMenuByCategory
} from '../services/menuServices';

describe('menuServices', () => {
  test('getAllMenuItems returns all items with the required fields', async () => {
    const items = await getAllMenuItems();
    expect(items.length).toBeGreaterThan(0);
    items.forEach(item => {
      expect(typeof item.id).toBe('string');
      expect(typeof item.name).toBe('string');
      expect(typeof item.category).toBe('string');
      expect(typeof item.price).toBe('number');
    });
  });

  test('categories in menu.json are lowercase', async () => {
    const items = await getAllMenuItems();
    items.forEach(item => expect(item.category).toBe(item.category.toLowerCase()));
  });

  test('getMenuItemById returns the item for a valid id', async () => {
    const item = await getMenuItemById('F101');
    expect(item?.id).toBe('F101');
  });

  test('getMenuItemById returns undefined for an invalid id', async () => {
    expect(await getMenuItemById('INVALID')).toBeUndefined();
  });

  test('filterMenuByCategory returns only items of that category', async () => {
    const veg = await filterMenuByCategory('veg');
    expect(veg.length).toBeGreaterThan(0);
    veg.forEach(item => expect(item.category).toBe('veg'));
  });

  test('filterMenuByCategory is case-insensitive', async () => {
    const a = await filterMenuByCategory('VEG');
    const b = await filterMenuByCategory('veg');
    expect(a).toEqual(b);
  });

  test('filterMenuByCategory does not mix veg and non-veg', async () => {
    const nonVeg = await filterMenuByCategory('non-veg');
    nonVeg.forEach(item => expect(item.category).toBe('non-veg'));
  });

  test('filterMenuByCategory returns [] for an unknown category', async () => {
    expect(await filterMenuByCategory('desserts')).toEqual([]);
  });
});
