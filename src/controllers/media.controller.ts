import { Request, Response, NextFunction } from 'express';
import * as minioService from '../services/minio.service';
import { formatCollection, formatSingle } from '../helpers/response';
import {
  AppError,
  ValidationError,
} from '../middleware/error.middleware';

export async function uploadMedia(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.file) {
      throw new ValidationError('No file uploaded. Use field name "file"');
    }

    const media = await minioService.uploadMedia({
      buffer: req.file.buffer,
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    res.status(201).json(formatSingle(media));
  } catch (error) {
    // Handle multer errors
    if (error instanceof Error && error.name === 'MulterError') {
      next(new AppError(400, 'ValidationError', error.message));
      return;
    }
    next(error);
  }
}

export async function listMedia(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } = await minioService.listMedia(
      req.query
    );
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function deleteMedia(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid media id');
    const result = await minioService.deleteMedia(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
