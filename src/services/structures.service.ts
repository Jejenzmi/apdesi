import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import {
  CreateStructureInput,
  UpdateStructureInput,
} from '../validators/structure.validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';

const mediaSelect = {
  id: true,
  documentId: true,
  name: true,
  alternativeText: true,
  caption: true,
  width: true,
  height: true,
  formats: true,
  hash: true,
  ext: true,
  mime: true,
  size: true,
  url: true,
  previewUrl: true,
  provider: true,
} satisfies Prisma.MediaSelect;

const structureSelect = {
  id: true,
  documentId: true,
  name: true,
  position: true,
  quote: true,
  level: true,
  region: true,
  order: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  photo: {
    select: mediaSelect,
  },
} satisfies Prisma.StructureSelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedStructures(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const level = query.level as string | undefined;

  const where: Prisma.StructureWhereInput = {
    publishedAt: { not: null },
    ...(level && ['DPP', 'DPD', 'DPC'].includes(level) && {
      level: level as 'DPP' | 'DPD' | 'DPC',
    }),
  };

  const [data, total] = await Promise.all([
    prisma.structure.findMany({
      where,
      orderBy: [{ level: 'asc' }, { order: 'asc' }],
      skip,
      take,
      select: structureSelect,
    }),
    prisma.structure.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllStructures(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const [data, total] = await Promise.all([
    prisma.structure.findMany({
      orderBy: { order: 'asc' },
      skip,
      take,
      select: structureSelect,
    }),
    prisma.structure.count(),
  ]);

  return { data, total, page, pageSize };
}

export async function createStructure(input: CreateStructureInput) {
  return prisma.structure.create({
    data: {
      name: input.name,
      position: input.position,
      quote: input.quote,
      level: input.level ?? 'DPP',
      region: input.region ?? null,
      order: input.order,
      photoId: input.photoId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: structureSelect,
  });
}

export async function updateStructure(id: number, input: UpdateStructureInput) {
  const existing = await prisma.structure.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Structure with id ${id} not found`);

  return prisma.structure.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
      ...(input.position !== undefined && { position: input.position }),
      ...(input.quote !== undefined && { quote: input.quote }),
      ...(input.level !== undefined && { level: input.level }),
      ...(input.region !== undefined && { region: input.region }),
      ...(input.order !== undefined && { order: input.order }),
      ...(input.photoId !== undefined && { photoId: input.photoId }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: structureSelect,
  });
}

export async function deleteStructure(id: number) {
  const existing = await prisma.structure.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Structure with id ${id} not found`);

  await prisma.structure.delete({ where: { id } });
  return { message: 'Structure deleted successfully' };
}

export async function publishStructure(id: number) {
  const existing = await prisma.structure.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Structure with id ${id} not found`);

  return prisma.structure.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: structureSelect,
  });
}

export async function unpublishStructure(id: number) {
  const existing = await prisma.structure.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Structure with id ${id} not found`);

  return prisma.structure.update({
    where: { id },
    data: { publishedAt: null },
    select: structureSelect,
  });
}
