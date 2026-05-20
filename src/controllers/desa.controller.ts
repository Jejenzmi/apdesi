import { Request, Response, NextFunction } from 'express';
import * as desaService from '../services/desa.service';
import { createDesaSchema, updateDesaSchema } from '../validators/desa.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await desaService.listPublishedDesa(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function getDesaDetail(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const slug = req.params['slug'] as string;
    const desa = await desaService.getDesaBySlug(slug);
    res.status(200).json(formatSingle(desa));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function adminListDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await desaService.listAllDesa(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function adminCreateDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = createDesaSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const desa = await desaService.createDesa(parsed.data);
    res.status(201).json(formatSingle(desa));
  } catch (error) {
    next(error);
  }
}

export async function adminUpdateDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid desa id');
    const parsed = updateDesaSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const desa = await desaService.updateDesa(id, parsed.data);
    res.status(200).json(formatSingle(desa));
  } catch (error) {
    next(error);
  }
}

export async function adminDeleteDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid desa id');
    const result = await desaService.deleteDesa(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function adminPublishDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid desa id');
    const desa = await desaService.publishDesa(id);
    res.status(200).json(formatSingle(desa));
  } catch (error) {
    next(error);
  }
}

export async function adminUnpublishDesa(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid desa id');
    const desa = await desaService.unpublishDesa(id);
    res.status(200).json(formatSingle(desa));
  } catch (error) {
    next(error);
  }
}
