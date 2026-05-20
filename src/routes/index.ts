import { Router } from 'express';
import authRouter from './auth.routes';
import {
  articlesPublicRouter,
  articlesAdminRouter,
} from './articles.routes';
import {
  categoriesPublicRouter,
  categoriesAdminRouter,
} from './categories.routes';
import {
  galleriesPublicRouter,
  galleriesAdminRouter,
} from './galleries.routes';
import {
  structuresPublicRouter,
  structuresAdminRouter,
} from './structures.routes';
import {
  tentangPublicRouter,
  visiPublicRouter,
  misiPublicRouter,
  tugasPokokPublicRouter,
  singleTypesAdminRouter,
} from './single-types.routes';
import { mediaAdminRouter } from './media.routes';
import { desaPublicRouter, desaAdminRouter } from './desa.routes';
import { potensiPublicRouter, potensiAdminRouter } from './potensi.routes';
import { gisPublicRouter, gisAdminRouter } from './gis.routes';
import { settingsPublicRouter, settingsAdminRouter } from './settings.routes';

const router = Router();

// ─── Health check ─────────────────────────────────────────────────────────────
router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'apdesi-backend',
  });
});

// ─── Auth ─────────────────────────────────────────────────────────────────────
router.use('/auth', authRouter);

// ─── Public API ───────────────────────────────────────────────────────────────
router.use('/articles', articlesPublicRouter);
router.use('/categories', categoriesPublicRouter);
router.use('/galleries', galleriesPublicRouter);
router.use('/structures', structuresPublicRouter);

// Single type public endpoints (exact paths)
router.use('/tentang', tentangPublicRouter);
router.use('/visi', visiPublicRouter);
router.use('/misi', misiPublicRouter);
router.use('/tugas-pokok', tugasPokokPublicRouter);

// ─── Public API — Ensiklopedia Desa / Potensi / GIS ──────────────────────────
router.use('/desa', desaPublicRouter);
router.use('/potensi', potensiPublicRouter);
router.use('/gis', gisPublicRouter);
router.use('/settings', settingsPublicRouter);

// ─── Admin API ────────────────────────────────────────────────────────────────
router.use('/admin/articles', articlesAdminRouter);
router.use('/admin/categories', categoriesAdminRouter);
router.use('/admin/galleries', galleriesAdminRouter);
router.use('/admin/structures', structuresAdminRouter);
router.use('/admin/media', mediaAdminRouter);
router.use('/admin/desa', desaAdminRouter);
router.use('/admin/potensi', potensiAdminRouter);
router.use('/admin/gis', gisAdminRouter);

// Single type admin endpoints (grouped under /admin)
router.use('/admin', singleTypesAdminRouter);
router.use('/admin/settings', settingsAdminRouter);

export default router;
