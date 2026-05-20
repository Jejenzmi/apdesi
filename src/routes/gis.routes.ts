import { Router } from 'express';
import * as gisController from '../controllers/gis.controller';
import { requireAdmin } from '../middleware/auth.middleware';

// ─── Public routes ────────────────────────────────────────────────────────────
const router = Router();

router.get('/features', gisController.listFeatures);
router.get('/map', gisController.getMapFeatures);
router.get('/features/:id', gisController.getFeatureDetail);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/features', requireAdmin, gisController.adminListFeatures);
adminRouter.post('/features', requireAdmin, gisController.adminCreateFeature);
adminRouter.put('/features/:id', requireAdmin, gisController.adminUpdateFeature);
adminRouter.delete('/features/:id', requireAdmin, gisController.adminDeleteFeature);
adminRouter.put('/features/:id/publish', requireAdmin, gisController.adminPublishFeature);
adminRouter.put('/features/:id/unpublish', requireAdmin, gisController.adminUnpublishFeature);

export { router as gisPublicRouter, adminRouter as gisAdminRouter };
