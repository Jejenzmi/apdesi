import { Request, Response, NextFunction } from 'express';
import * as potensiService from '../services/potensi.service';
import { createPotensiSchema, updatePotensiSchema } from '../validators/potensi.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await potensiService.listPublishedPotensi(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function getPotensiDetail(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid potensi id');
    const potensi = await potensiService.getPotensiById(id);
    res.status(200).json(formatSingle(potensi));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function adminListPotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await potensiService.listAllPotensi(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function adminCreatePotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = createPotensiSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const potensi = await potensiService.createPotensi(parsed.data);
    res.status(201).json(formatSingle(potensi));
  } catch (error) {
    next(error);
  }
}

export async function adminUpdatePotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid potensi id');
    const parsed = updatePotensiSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const potensi = await potensiService.updatePotensi(id, parsed.data);
    res.status(200).json(formatSingle(potensi));
  } catch (error) {
    next(error);
  }
}

export async function adminDeletePotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid potensi id');
    const result = await potensiService.deletePotensi(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function adminPublishPotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid potensi id');
    const potensi = await potensiService.publishPotensi(id);
    res.status(200).json(formatSingle(potensi));
  } catch (error) {
    next(error);
  }
}

export async function adminUnpublishPotensi(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid potensi id');
    const potensi = await potensiService.unpublishPotensi(id);
    res.status(200).json(formatSingle(potensi));
  } catch (error) {
    next(error);
  }
}
