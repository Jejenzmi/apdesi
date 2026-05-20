import { Request, Response, NextFunction } from 'express';
import * as articlesService from '../services/articles.service';
import {
  createArticleSchema,
  updateArticleSchema,
} from '../validators/article.validator';
import { formatCollection, formatSingle } from '../helpers/response';
import { ValidationError } from '../middleware/error.middleware';

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedArticles(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await articlesService.listPublishedArticles(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function getPublishedArticleById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid article id');
    const article = await articlesService.getPublishedArticleById(id);
    res.status(200).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}

export async function getArticleBySlug(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const slug = req.params['slug'] as string;
    const article = await articlesService.getArticleBySlug(slug);
    res.status(200).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllArticles(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { data, total, page, pageSize } =
      await articlesService.listAllArticles(req.query);
    res.status(200).json(formatCollection(data, total, page, pageSize));
  } catch (error) {
    next(error);
  }
}

export async function createArticle(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = createArticleSchema.parse(req.body);
    const article = await articlesService.createArticle(input, req.user!.id);
    res.status(201).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}

export async function updateArticle(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid article id');
    const input = updateArticleSchema.parse(req.body);
    const article = await articlesService.updateArticle(id, input);
    res.status(200).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}

export async function deleteArticle(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid article id');
    const result = await articlesService.deleteArticle(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function publishArticle(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid article id');
    const article = await articlesService.publishArticle(id);
    res.status(200).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}

export async function unpublishArticle(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseInt(req.params['id'] as string, 10);
    if (isNaN(id)) throw new ValidationError('Invalid article id');
    const article = await articlesService.unpublishArticle(id);
    res.status(200).json(formatSingle(article));
  } catch (error) {
    next(error);
  }
}
