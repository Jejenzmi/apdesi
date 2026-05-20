import { Request, Response, NextFunction } from 'express';
import * as gisService from '../services/gis.service';
import { createGisFeatureSchema, updateGisFeatureSchema } from '../validators/gis.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listFeatures(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await gisService.listPublishedFeatures(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function getMapFeatures(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const features = await gisService.getAllFeaturesForMap();
    res.status(200).json({ data: features });
  } catch (error) {
    next(error);
  }
}

export async function getFeatureDetail(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid feature id');
    const feature = await gisService.getFeatureById(id);
    res.status(200).json(formatSingle(feature));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function adminListFeatures(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await gisService.listAllFeatures(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function adminCreateFeature(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = createGisFeatureSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const feature = await gisService.createFeature(parsed.data);
    res.status(201).json(formatSingle(feature));
  } catch (error) {
    next(error);
  }
}

export async function adminUpdateFeature(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid feature id');
    const parsed = updateGisFeatureSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(
        parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ')
      );
    }
    const feature = await gisService.updateFeature(id, parsed.data);
    res.status(200).json(formatSingle(feature));
  } catch (error) {
    next(error);
  }
}

export async function adminDeleteFeature(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid feature id');
    const result = await gisService.deleteFeature(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function adminPublishFeature(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid feature id');
    const feature = await gisService.publishFeature(id);
    res.status(200).json(formatSingle(feature));
  } catch (error) {
    next(error);
  }
}

export async function adminUnpublishFeature(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid feature id');
    const feature = await gisService.unpublishFeature(id);
    res.status(200).json(formatSingle(feature));
  } catch (error) {
    next(error);
  }
}
