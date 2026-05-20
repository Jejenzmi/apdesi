import { z } from 'zod';

export const createDesaSchema = z.object({
  name: z.string().min(1),
  slug: z.string().optional(),
  province: z.string().min(1),
  regency: z.string().min(1),
  district: z.string().min(1),
  postalCode: z.string().optional(),
  population: z.number().int().positive().optional(),
  area: z.number().positive().optional(),
  foundedYear: z
    .number()
    .int()
    .min(1900)
    .max(new Date().getFullYear())
    .optional(),
  villageHead: z.string().optional(),
  description: z.unknown().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  altitude: z.number().optional(),
  geoJson: z.unknown().optional(),
  thumbnailId: z.number().int().positive().optional(),
  publishedAt: z.string().optional(),
});

export const updateDesaSchema = createDesaSchema.partial();
export type CreateDesaInput = z.infer<typeof createDesaSchema>;
export type UpdateDesaInput = z.infer<typeof updateDesaSchema>;
