import { Router } from 'express';
import { getMenu, getMenuItem } from '../controllers/menuController';

const router = Router();

router.get('/', getMenu);          // GET /menu  or  /menu?category=veg
router.get('/:id', getMenuItem);   // GET /menu/:id

export default router;
