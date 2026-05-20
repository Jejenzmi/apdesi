import { Router } from 'express';
import * as structuresController from '../controllers/structures.controller';
import { requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// ─── Public routes ────────────────────────────────────────────────────────────
router.get('/', structuresController.listPublishedStructures);

// ─── Admin routes ─────────────────────────────────────────────────────────────
const adminRouter = Router();

adminRouter.get('/', requireAdmin, structuresController.listAllStructures);
adminRouter.post('/', requireAdmin, structuresController.createStructure);
adminRouter.put('/:id', requireAdmin, structuresController.updateStructure);
adminRouter.delete('/:id', requireAdmin, structuresController.deleteStructure);
adminRouter.put(
  '/:id/publish',
  requireAdmin,
  structuresController.publishStructure
);
adminRouter.put(
  '/:id/unpublish',
  requireAdmin,
  structuresController.unpublishStructure
);

export {
  router as structuresPublicRouter,
  adminRouter as structuresAdminRouter,
};
