import { z } from 'zod';

export const createGisFeatureSchema = z.object({
  name: z.string().min(1),
  featureType: z.enum(['Point', 'LineString', 'Polygon']).default('Point'),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  geoJson: z.unknown().optional(),
  color: z.string().default('#3388ff'),
  icon: z.string().optional(),
  description: z.string().optional(),
  desaId: z.number().int().positive().optional(),
  publishedAt: z.string().optional(),
});

export const updateGisFeatureSchema = createGisFeatureSchema.partial();
export type CreateGisFeatureInput = z.infer<typeof createGisFeatureSchema>;
export type UpdateGisFeatureInput = z.infer<typeof updateGisFeatureSchema>;
