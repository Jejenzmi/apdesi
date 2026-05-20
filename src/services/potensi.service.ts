import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import { CreatePotensiInput, UpdatePotensiInput } from '../validators/potensi.validator';
import { Request } from 'express';
import { Prisma, PotensiType } from '@prisma/client';

// ─── Media select shape ───────────────────────────────────────────────────────

const mediaSelect = {
  id: true,
  documentId: true,
  name: true,
  alternativeText: true,
  url: true,
  width: true,
  height: true,
  mime: true,
  size: true,
  provider: true,
} satisfies Prisma.MediaSelect;

// ─── Select shape ─────────────────────────────────────────────────────────────

const potensiSelect = {
  id: true,
  documentId: true,
  type: true,
  title: true,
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
  thumbnail: { select: mediaSelect },
} satisfies Prisma.DesaPotensiSelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedPotensi(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const desaId = query.desaId ? parseInt(query.desaId as string, 10) : undefined;
  const type = query.type as PotensiType | undefined;

  const where: Prisma.DesaPotensiWhereInput = {
    publishedAt: { not: null },
    ...(desaId && !isNaN(desaId) && { desaId }),
    ...(type && { type }),
  };

  const [data, total] = await Promise.all([
    prisma.desaPotensi.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: potensiSelect,
    }),
    prisma.desaPotensi.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function getPotensiById(id: number) {
  const potensi = await prisma.desaPotensi.findFirst({
    where: { id, publishedAt: { not: null } },
    select: potensiSelect,
  });

  if (!potensi) {
    throw new NotFoundError(`Potensi with id ${id} not found`);
  }

  return potensi;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllPotensi(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const desaId = query.desaId ? parseInt(query.desaId as string, 10) : undefined;
  const type = query.type as PotensiType | undefined;

  const where: Prisma.DesaPotensiWhereInput = {
    ...(desaId && !isNaN(desaId) && { desaId }),
    ...(type && { type }),
  };

  const [data, total] = await Promise.all([
    prisma.desaPotensi.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: potensiSelect,
    }),
    prisma.desaPotensi.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function createPotensi(input: CreatePotensiInput) {
  // Verify desa exists
  const desa = await prisma.desaEntry.findUnique({ where: { id: input.desaId } });
  if (!desa) throw new NotFoundError(`Desa with id ${input.desaId} not found`);

  const potensi = await prisma.desaPotensi.create({
    data: {
      desaId: input.desaId,
      type: input.type,
      title: input.title,
      description: input.description !== undefined
        ? (input.description as Prisma.InputJsonValue)
        : Prisma.JsonNull,
      thumbnailId: input.thumbnailId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: potensiSelect,
  });

  return potensi;
}

export async function updatePotensi(id: number, input: UpdatePotensiInput) {
  const existing = await prisma.desaPotensi.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Potensi with id ${id} not found`);

  if (input.desaId && input.desaId !== existing.desaId) {
    const desa = await prisma.desaEntry.findUnique({ where: { id: input.desaId } });
    if (!desa) throw new NotFoundError(`Desa with id ${input.desaId} not found`);
  }

  const potensi = await prisma.desaPotensi.update({
    where: { id },
    data: {
      ...(input.desaId !== undefined && { desaId: input.desaId }),
      ...(input.type !== undefined && { type: input.type }),
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && {
        description: input.description as Prisma.InputJsonValue,
      }),
      ...(input.thumbnailId !== undefined && { thumbnailId: input.thumbnailId }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: potensiSelect,
  });

  return potensi;
}

export async function deletePotensi(id: number) {
  const existing = await prisma.desaPotensi.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Potensi with id ${id} not found`);

  await prisma.desaPotensi.delete({ where: { id } });
  return { message: 'Potensi deleted successfully' };
}

export async function publishPotensi(id: number) {
  const existing = await prisma.desaPotensi.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Potensi with id ${id} not found`);

  return prisma.desaPotensi.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: potensiSelect,
  });
}

export async function unpublishPotensi(id: number) {
  const existing = await prisma.desaPotensi.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Potensi with id ${id} not found`);

  return prisma.desaPotensi.update({
    where: { id },
    data: { publishedAt: null },
    select: potensiSelect,
  });
}
