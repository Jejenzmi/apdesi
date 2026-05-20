import { Router } from 'express';
import * as desaController from '../controllers/desa.controller';
import { requireAdmin } from '../middleware/auth.middleware';

// ─── Public routes ────────────────────────────────────────────────────────────
const router = Router();

router.get('/', desaController.listDesa);
router.get('/:slug', desaController.getDesaDetail);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/', requireAdmin, desaController.adminListDesa);
adminRouter.post('/', requireAdmin, desaController.adminCreateDesa);
adminRouter.put('/:id', requireAdmin, desaController.adminUpdateDesa);
adminRouter.delete('/:id', requireAdmin, desaController.adminDeleteDesa);
adminRouter.put('/:id/publish', requireAdmin, desaController.adminPublishDesa);
adminRouter.put('/:id/unpublish', requireAdmin, desaController.adminUnpublishDesa);

export { router as desaPublicRouter, adminRouter as desaAdminRouter };
