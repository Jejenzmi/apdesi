import { Router } from 'express';
import * as categoriesController from '../controllers/categories.controller';
import { requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// ─── Public routes ────────────────────────────────────────────────────────────
router.get('/', categoriesController.listPublishedCategories);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/', requireAdmin, categoriesController.listAllCategories);
adminRouter.post('/', requireAdmin, categoriesController.createCategory);
adminRouter.put('/:id', requireAdmin, categoriesController.updateCategory);
adminRouter.delete('/:id', requireAdmin, categoriesController.deleteCategory);
adminRouter.put(
  '/:id/publish',
  requireAdmin,
  categoriesController.publishCategory
);
adminRouter.put(
  '/:id/unpublish',
  requireAdmin,
  categoriesController.unpublishCategory
);

export {
  router as categoriesPublicRouter,
  adminRouter as categoriesAdminRouter,
};
