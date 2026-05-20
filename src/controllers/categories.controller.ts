import { Request, Response, NextFunction } from 'express';
import * as categoriesService from '../services/categories.service';
import {
  createCategorySchema,
  updateCategorySchema,
} from '../validators/category.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedCategories(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await categoriesService.listPublishedCategories(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllCategories(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await categoriesService.listAllCategories(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function createCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = createCategorySchema.parse(req.body);
    const category = await categoriesService.createCategory(input);
    res.status(201).json(formatSingle(category));
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid category id');
    const input = updateCategorySchema.parse(req.body);
    const category = await categoriesService.updateCategory(id, input);
    res.status(200).json(formatSingle(category));
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid category id');
    const result = await categoriesService.deleteCategory(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function publishCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid category id');
    const category = await categoriesService.publishCategory(id);
    res.status(200).json(formatSingle(category));
  } catch (error) {
    next(error);
  }
}

export async function unpublishCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid category id');
    const category = await categoriesService.unpublishCategory(id);
    res.status(200).json(formatSingle(category));
  } catch (error) {
    next(error);
  }
}
