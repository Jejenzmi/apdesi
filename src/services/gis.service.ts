import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import { CreateGisFeatureInput, UpdateGisFeatureInput } from '../validators/gis.validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';

// ─── Select shape ─────────────────────────────────────────────────────────────

const featureSelect = {
  id: true,
  documentId: true,
  name: true,
  featureType: true,
  latitude: true,
  longitude: true,
  geoJson: true,
  color: true,
  icon: true,
  description: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  desa: {
    select: {
      id: true,
      name: true,
      slug: true,
    },
  },
} satisfies Prisma.GisFeatureSelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedFeatures(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const desaId = query.desaId ? parseInt(query.desaId as string, 10) : undefined;
  const featureType = query.featureType as string | undefined;

  const where: Prisma.GisFeatureWhereInput = {
    publishedAt: { not: null },
    ...(desaId && !isNaN(desaId) && { desaId }),
    ...(featureType && { featureType }),
  };

  const [data, total] = await Promise.all([
    prisma.gisFeature.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: featureSelect,
    }),
    prisma.gisFeature.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function getAllFeaturesForMap() {
  const features = await prisma.gisFeature.findMany({
    where: { publishedAt: { not: null } },
    orderBy: { name: 'asc' },
    select: {
      id: true,
      documentId: true,
      name: true,
      featureType: true,
      latitude: true,
      longitude: true,
      geoJson: true,
      color: true,
      icon: true,
      description: true,
      desa: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });

  return features;
}

export async function getFeatureById(id: number) {
  const feature = await prisma.gisFeature.findFirst({
    where: { id, publishedAt: { not: null } },
    select: featureSelect,
  });

  if (!feature) {
    throw new NotFoundError(`GIS feature with id ${id} not found`);
  }

  return feature;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllFeatures(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const desaId = query.desaId ? parseInt(query.desaId as string, 10) : undefined;
  const featureType = query.featureType as string | undefined;

  const where: Prisma.GisFeatureWhereInput = {
    ...(desaId && !isNaN(desaId) && { desaId }),
    ...(featureType && { featureType }),
  };

  const [data, total] = await Promise.all([
    prisma.gisFeature.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: featureSelect,
    }),
    prisma.gisFeature.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function createFeature(input: CreateGisFeatureInput) {
  if (input.desaId) {
    const desa = await prisma.desaEntry.findUnique({ where: { id: input.desaId } });
    if (!desa) throw new NotFoundError(`Desa with id ${input.desaId} not found`);
  }

  const feature = await prisma.gisFeature.create({
    data: {
      name: input.name,
      featureType: input.featureType,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      geoJson: input.geoJson !== undefined
        ? (input.geoJson as Prisma.InputJsonValue)
        : Prisma.JsonNull,
      color: input.color,
      icon: input.icon ?? null,
      description: input.description ?? null,
      desaId: input.desaId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: featureSelect,
  });

  return feature;
}

export async function updateFeature(id: number, input: UpdateGisFeatureInput) {
  const existing = await prisma.gisFeature.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`GIS feature with id ${id} not found`);

  if (input.desaId) {
    const desa = await prisma.desaEntry.findUnique({ where: { id: input.desaId } });
    if (!desa) throw new NotFoundError(`Desa with id ${input.desaId} not found`);
  }

  const feature = await prisma.gisFeature.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
      ...(input.featureType !== undefined && { featureType: input.featureType }),
      ...(input.latitude !== undefined && { latitude: input.latitude }),
      ...(input.longitude !== undefined && { longitude: input.longitude }),
      ...(input.geoJson !== undefined && {
        geoJson: input.geoJson as Prisma.InputJsonValue,
      }),
      ...(input.color !== undefined && { color: input.color }),
      ...(input.icon !== undefined && { icon: input.icon }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.desaId !== undefined && { desaId: input.desaId }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: featureSelect,
  });

  return feature;
}

export async function deleteFeature(id: number) {
  const existing = await prisma.gisFeature.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`GIS feature with id ${id} not found`);

  await prisma.gisFeature.delete({ where: { id } });
  return { message: 'GIS feature deleted successfully' };
}

export async function publishFeature(id: number) {
  const existing = await prisma.gisFeature.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`GIS feature with id ${id} not found`);

  return prisma.gisFeature.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: featureSelect,
  });
}

export async function unpublishFeature(id: number) {
  const existing = await prisma.gisFeature.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`GIS feature with id ${id} not found`);

  return prisma.gisFeature.update({
    where: { id },
    data: { publishedAt: null },
    select: featureSelect,
  });
}
