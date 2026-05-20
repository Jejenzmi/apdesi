import { Router } from 'express';
import * as singleTypesController from '../controllers/single-types.controller';
import { requireAdmin } from '../middleware/auth.middleware';

// ─── Public routers (individual, mounted at specific paths) ──────────────────

export const tentangPublicRouter = Router();
tentangPublicRouter.get('/', singleTypesController.getTentang);

export const visiPublicRouter = Router();
visiPublicRouter.get('/', singleTypesController.getVisi);

export const misiPublicRouter = Router();
misiPublicRouter.get('/', singleTypesController.getMisi);

export const tugasPokokPublicRouter = Router();
tugasPokokPublicRouter.get('/', singleTypesController.getTugasPokok);

// ─── Admin routers ────────────────────────────────────────────────────────────

export const singleTypesAdminRouter = Router();

// Tentang
singleTypesAdminRouter.get(
  '/tentang',
  requireAdmin,
  singleTypesController.getTentangAdmin
);
singleTypesAdminRouter.put(
  '/tentang',
  requireAdmin,
  singleTypesController.upsertTentang
);
singleTypesAdminRouter.put(
  '/tentang/publish',
  requireAdmin,
  singleTypesController.publishTentang
);
singleTypesAdminRouter.put(
  '/tentang/unpublish',
  requireAdmin,
  singleTypesController.unpublishTentang
);

// Visi
singleTypesAdminRouter.get(
  '/visi',
  requireAdmin,
  singleTypesController.getVisiAdmin
);
singleTypesAdminRouter.put(
  '/visi',
  requireAdmin,
  singleTypesController.upsertVisi
);
singleTypesAdminRouter.put(
  '/visi/publish',
  requireAdmin,
  singleTypesController.publishVisi
);
singleTypesAdminRouter.put(
  '/visi/unpublish',
  requireAdmin,
  singleTypesController.unpublishVisi
);

// Misi
singleTypesAdminRouter.get(
  '/misi',
  requireAdmin,
  singleTypesController.getMisiAdmin
);
singleTypesAdminRouter.put(
  '/misi',
  requireAdmin,
  singleTypesController.upsertMisi
);
singleTypesAdminRouter.put(
  '/misi/publish',
  requireAdmin,
  singleTypesController.publishMisi
);
singleTypesAdminRouter.put(
  '/misi/unpublish',
  requireAdmin,
  singleTypesController.unpublishMisi
);

// Tugas Pokok
singleTypesAdminRouter.get(
  '/tugas-pokok',
  requireAdmin,
  singleTypesController.getTugasPokokAdmin
);
singleTypesAdminRouter.put(
  '/tugas-pokok',
  requireAdmin,
  singleTypesController.upsertTugasPokok
);
singleTypesAdminRouter.put(
  '/tugas-pokok/publish',
  requireAdmin,
  singleTypesController.publishTugasPokok
);
singleTypesAdminRouter.put(
  '/tugas-pokok/unpublish',
  requireAdmin,
  singleTypesController.unpublishTugasPokok
);
