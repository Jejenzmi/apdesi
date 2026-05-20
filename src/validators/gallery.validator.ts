import { z } from 'zod';

export const createGallerySchema = z.object({
  title: z.string().min(1, 'Title is required').max(500, 'Title too long'),
  description: z.string().max(1000, 'Description too long').optional().nullable(),
  location: z.string().min(1, 'Location is required').max(300, 'Location too long'),
  date: z.string().min(1, 'Date is required'),
  isHeader: z.boolean().default(false),
  mediaId: z.number().int().positive().optional().nullable(),
  publishedAt: z.string().datetime().optional().nullable(),
});

export const updateGallerySchema = createGallerySchema.partial();

export type CreateGalleryInput = z.infer<typeof createGallerySchema>;
export type UpdateGalleryInput = z.infer<typeof updateGallerySchema>;
