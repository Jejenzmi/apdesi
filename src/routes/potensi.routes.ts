import { Router } from 'express';
import * as potensiController from '../controllers/potensi.controller';
import { requireAdmin } from '../middleware/auth.middleware';

// ─── Public routes ────────────────────────────────────────────────────────────
const router = Router();

router.get('/', potensiController.listPotensi);
router.get('/:id', potensiController.getPotensiDetail);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/', requireAdmin, potensiController.adminListPotensi);
adminRouter.post('/', requireAdmin, potensiController.adminCreatePotensi);
adminRouter.put('/:id', requireAdmin, potensiController.adminUpdatePotensi);
adminRouter.delete('/:id', requireAdmin, potensiController.adminDeletePotensi);
adminRouter.put('/:id/publish', requireAdmin, potensiController.adminPublishPotensi);
adminRouter.put('/:id/unpublish', requireAdmin, potensiController.adminUnpublishPotensi);

export { router as potensiPublicRouter, adminRouter as potensiAdminRouter };
