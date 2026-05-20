import { z } from 'zod';
import { PotensiType } from '@prisma/client';

export const createPotensiSchema = z.object({
  desaId: z.number().int().positive(),
  type: z.nativeEnum(PotensiType).default('LAINNYA'),
  title: z.string().min(1),
  description: z.unknown().optional(),
  thumbnailId: z.number().int().positive().optional(),
  publishedAt: z.string().optional(),
});

export const updatePotensiSchema = createPotensiSchema
  .partial()
  .omit({ desaId: true })
  .extend({ desaId: z.number().int().positive().optional() });

export type CreatePotensiInput = z.infer<typeof createPotensiSchema>;
export type UpdatePotensiInput = z.infer<typeof updatePotensiSchema>;
