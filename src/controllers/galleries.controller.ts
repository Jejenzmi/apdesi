import { Request, Response, NextFunction } from 'express';
import * as galleriesService from '../services/galleries.service';
import {
  createGallerySchema,
  updateGallerySchema,
} from '../validators/gallery.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedGalleries(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await galleriesService.listPublishedGalleries(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllGalleries(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await galleriesService.listAllGalleries(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function createGallery(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = createGallerySchema.parse(req.body);
    const gallery = await galleriesService.createGallery(input);
    res.status(201).json(formatSingle(gallery));
  } catch (error) {
    next(error);
  }
}

export async function updateGallery(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid gallery id');
    const input = updateGallerySchema.parse(req.body);
    const gallery = await galleriesService.updateGallery(id, input);
    res.status(200).json(formatSingle(gallery));
  } catch (error) {
    next(error);
  }
}

export async function deleteGallery(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid gallery id');
    const result = await galleriesService.deleteGallery(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function publishGallery(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid gallery id');
    const gallery = await galleriesService.publishGallery(id);
    res.status(200).json(formatSingle(gallery));
  } catch (error) {
    next(error);
  }
}

export async function unpublishGallery(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid gallery id');
    const gallery = await galleriesService.unpublishGallery(id);
    res.status(200).json(formatSingle(gallery));
  } catch (error) {
    next(error);
  }
}
