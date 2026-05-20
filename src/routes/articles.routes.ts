import { Router } from 'express';
import * as articlesController from '../controllers/articles.controller';
import { requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// ─── Public routes ────────────────────────────────────────────────────────────
// IMPORTANT: /slug/:slug must be before /:id to avoid "slug" being parsed as id
router.get('/slug/:slug', articlesController.getArticleBySlug);
router.get('/', articlesController.listPublishedArticles);
router.get('/:id', articlesController.getPublishedArticleById);

// ─── Admin routes ─────────────────────────────────────────────────────────────
// Mounted at /api/admin/articles via index.ts
const adminRouter = Router();

adminRouter.get('/', requireAdmin, articlesController.listAllArticles);
adminRouter.post('/', requireAdmin, articlesController.createArticle);
adminRouter.put('/:id', requireAdmin, articlesController.updateArticle);
adminRouter.delete('/:id', requireAdmin, articlesController.deleteArticle);
adminRouter.put('/:id/publish', requireAdmin, articlesController.publishArticle);
adminRouter.put(
  '/:id/unpublish',
  requireAdmin,
  articlesController.unpublishArticle
);

export { router as articlesPublicRouter, adminRouter as articlesAdminRouter };
