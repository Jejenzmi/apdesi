import { Request, Response, NextFunction } from 'express';
import * as structuresService from '../services/structures.service';
import {
  createStructureSchema,
  updateStructureSchema,
} from '../validators/structure.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedStructures(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await structuresService.listPublishedStructures(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllStructures(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await structuresService.listAllStructures(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function createStructure(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = createStructureSchema.parse(req.body);
    const structure = await structuresService.createStructure(input);
    res.status(201).json(formatSingle(structure));
  } catch (error) {
    next(error);
  }
}

export async function updateStructure(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid structure id');
    const input = updateStructureSchema.parse(req.body);
    const structure = await structuresService.updateStructure(id, input);
    res.status(200).json(formatSingle(structure));
  } catch (error) {
    next(error);
  }
}

export async function deleteStructure(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid structure id');
    const result = await structuresService.deleteStructure(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function publishStructure(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid structure id');
    const structure = await structuresService.publishStructure(id);
    res.status(200).json(formatSingle(structure));
  } catch (error) {
    next(error);
  }
}

export async function unpublishStructure(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid structure id');
    const structure = await structuresService.unpublishStructure(id);
    res.status(200).json(formatSingle(structure));
  } catch (error) {
    next(error);
  }
}
