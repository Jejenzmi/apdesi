import { Router } from 'express';
import * as mediaController from '../controllers/media.controller';
import { requireAdmin } from '../middleware/auth.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const adminRouter = Router();

adminRouter.post(
  '/upload',
  requireAdmin,
  uploadSingle,
  mediaController.uploadMedia
);
adminRouter.get('/', requireAdmin, mediaController.listMedia);
adminRouter.delete('/:id', requireAdmin, mediaController.deleteMedia);

export { adminRouter as mediaAdminRouter };
