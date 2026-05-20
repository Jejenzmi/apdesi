import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { requireAdmin } from '../middleware/auth.middleware';
import {
  getSetting,
  listSettings,
  upsertSetting,
  deleteSetting,
} from '../services/settings.service';

export const settingsPublicRouter = Router();
export const settingsAdminRouter = Router();

// ─── Public: GET /api/settings/:key ──────────────────────────────────────────

settingsPublicRouter.get('/:key', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const setting = await getSetting(req.params.key);
    if (!setting) {
      res.status(404).json({ message: 'Setting not found' });
      return;
    }
    res.json(setting);
  } catch (err) {
    next(err);
  }
});

// ─── Admin: GET /api/admin/settings ──────────────────────────────────────────

settingsAdminRouter.get(
  '/',
  requireAdmin,
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const settings = await listSettings();
      res.json({ data: settings });
    } catch (err) {
      next(err);
    }
  },
);

// ─── Admin: PUT /api/admin/settings/:key ─────────────────────────────────────

const upsertSchema = z.object({ value: z.string() });

settingsAdminRouter.put(
  '/:key',
  requireAdmin,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = upsertSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ message: 'Invalid body', errors: parsed.error.flatten() });
        return;
      }
      const setting = await upsertSetting(req.params.key, parsed.data.value);
      res.json(setting);
    } catch (err) {
      next(err);
    }
  },
);

// ─── Admin: DELETE /api/admin/settings/:key ───────────────────────────────────

settingsAdminRouter.delete(
  '/:key',
  requireAdmin,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await deleteSetting(req.params.key);
      if (!result) {
        res.status(404).json({ message: 'Setting not found' });
        return;
      }
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
);
