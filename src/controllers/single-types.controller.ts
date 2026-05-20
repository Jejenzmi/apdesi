import { Request, Response, NextFunction } from 'express';
import * as singleTypesService from '../services/single-types.service';
import { formatSingleType } from '../helpers/response';
import { z } from 'zod';

type SingleTypeModel = 'tentang' | 'visi' | 'misi' | 'tugasPokok';

const upsertSchema = z.object({
  text: z.any().optional(),
  publishedAt: z.string().datetime().optional().nullable(),
});

function makePublicHandler(type: SingleTypeModel) {
  return async function (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await singleTypesService.getPublishedSingleType(type);
      res.status(200).json(formatSingleType(data));
    } catch (error) {
      next(error);
    }
  };
}

function makeGetAdminHandler(type: SingleTypeModel) {
  return async function (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await singleTypesService.getSingleType(type);
      res.status(200).json(formatSingleType(data));
    } catch (error) {
      next(error);
    }
  };
}

function makeUpsertHandler(type: SingleTypeModel) {
  return async function (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const input = upsertSchema.parse(req.body);
      const data = await singleTypesService.upsertSingleType(type, input);
      res.status(200).json(formatSingleType(data));
    } catch (error) {
      next(error);
    }
  };
}

function makePublishHandler(type: SingleTypeModel) {
  return async function (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await singleTypesService.publishSingleType(type);
      res.status(200).json(formatSingleType(data));
    } catch (error) {
      next(error);
    }
  };
}

function makeUnpublishHandler(type: SingleTypeModel) {
  return async function (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await singleTypesService.unpublishSingleType(type);
      res.status(200).json(formatSingleType(data));
    } catch (error) {
      next(error);
    }
  };
}

// ─── Tentang ──────────────────────────────────────────────────────────────────
export const getTentang = makePublicHandler('tentang');
export const getTentangAdmin = makeGetAdminHandler('tentang');
export const upsertTentang = makeUpsertHandler('tentang');
export const publishTentang = makePublishHandler('tentang');
export const unpublishTentang = makeUnpublishHandler('tentang');

// ─── Visi ─────────────────────────────────────────────────────────────────────
export const getVisi = makePublicHandler('visi');
export const getVisiAdmin = makeGetAdminHandler('visi');
export const upsertVisi = makeUpsertHandler('visi');
export const publishVisi = makePublishHandler('visi');
export const unpublishVisi = makeUnpublishHandler('visi');

// ─── Misi ─────────────────────────────────────────────────────────────────────
export const getMisi = makePublicHandler('misi');
export const getMisiAdmin = makeGetAdminHandler('misi');
export const upsertMisi = makeUpsertHandler('misi');
export const publishMisi = makePublishHandler('misi');
export const unpublishMisi = makeUnpublishHandler('misi');

// ─── TugasPokok ───────────────────────────────────────────────────────────────
export const getTugasPokok = makePublicHandler('tugasPokok');
export const getTugasPokokAdmin = makeGetAdminHandler('tugasPokok');
export const upsertTugasPokok = makeUpsertHandler('tugasPokok');
export const publishTugasPokok = makePublishHandler('tugasPokok');
export const unpublishTugasPokok = makeUnpublishHandler('tugasPokok');
