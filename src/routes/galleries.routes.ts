import { Router } from 'express';
import * as galleriesController from '../controllers/galleries.controller';
import { requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// ─── Public routes ────────────────────────────────────────────────────────────
router.get('/', galleriesController.listPublishedGalleries);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/', requireAdmin, galleriesController.listAllGalleries);
adminRouter.post('/', requireAdmin, galleriesController.createGallery);
adminRouter.put('/:id', requireAdmin, galleriesController.updateGallery);
adminRouter.delete('/:id', requireAdmin, galleriesController.deleteGallery);
adminRouter.put(
  '/:id/publish',
  requireAdmin,
  galleriesController.publishGallery
);
adminRouter.put(
  '/:id/unpublish',
  requireAdmin,
  galleriesController.unpublishGallery
);

export { router as galleriesPublicRouter, adminRouter as galleriesAdminRouter };
