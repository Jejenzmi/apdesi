import { z } from 'zod';

const orgLevelEnum = z.enum(['DPP', 'DPD', 'DPC']);

export const createStructureSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200, 'Name too long'),
  position: z.string().min(1, 'Position is required').max(200, 'Position too long'),
  quote: z.string().min(1, 'Quote is required').max(1000, 'Quote too long'),
  level: orgLevelEnum.default('DPP'),
  region: z.string().max(200).optional().nullable(),
  order: z.number().int().min(0, 'Order must be a non-negative integer'),
  photoId: z.number().int().positive().optional().nullable(),
  publishedAt: z.string().datetime().optional().nullable(),
});

export const updateStructureSchema = createStructureSchema.partial();

export type CreateStructureInput = z.infer<typeof createStructureSchema>;
export type UpdateStructureInput = z.infer<typeof updateStructureSchema>;
