import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import {
  CreateGalleryInput,
  UpdateGalleryInput,
} from '../validators/gallery.validator';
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

const gallerySelect = {
  id: true,
  documentId: true,
  title: true,
  description: true,
  location: true,
  date: true,
  isHeader: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  media: {
    select: mediaSelect,
  },
} satisfies Prisma.GallerySelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedGalleries(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const isHeaderRaw = query.isHeader as string | undefined;

  const where: Prisma.GalleryWhereInput = {
    publishedAt: { not: null },
    ...(isHeaderRaw !== undefined && {
      isHeader: isHeaderRaw === 'true',
    }),
  };

  const [data, total] = await Promise.all([
    prisma.gallery.findMany({
      where,
      orderBy: { date: 'desc' },
      skip,
      take,
      select: gallerySelect,
    }),
    prisma.gallery.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllGalleries(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const [data, total] = await Promise.all([
    prisma.gallery.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: gallerySelect,
    }),
    prisma.gallery.count(),
  ]);

  return { data, total, page, pageSize };
}

export async function createGallery(input: CreateGalleryInput) {
  return prisma.gallery.create({
    data: {
      title: input.title,
      description: input.description ?? null,
      location: input.location,
      date: new Date(input.date),
      isHeader: input.isHeader ?? false,
      mediaId: input.mediaId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: gallerySelect,
  });
}

export async function updateGallery(id: number, input: UpdateGalleryInput) {
  const existing = await prisma.gallery.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Gallery with id ${id} not found`);

  return prisma.gallery.update({
    where: { id },
    data: {
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.location !== undefined && { location: input.location }),
      ...(input.date !== undefined && { date: new Date(input.date) }),
      ...(input.isHeader !== undefined && { isHeader: input.isHeader }),
      ...(input.mediaId !== undefined && { mediaId: input.mediaId }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: gallerySelect,
  });
}

export async function deleteGallery(id: number) {
  const existing = await prisma.gallery.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Gallery with id ${id} not found`);

  await prisma.gallery.delete({ where: { id } });
  return { message: 'Gallery deleted successfully' };
}

export async function publishGallery(id: number) {
  const existing = await prisma.gallery.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Gallery with id ${id} not found`);

  return prisma.gallery.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: gallerySelect,
  });
}

export async function unpublishGallery(id: number) {
  const existing = await prisma.gallery.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Gallery with id ${id} not found`);

  return prisma.gallery.update({
    where: { id },
    data: { publishedAt: null },
    select: gallerySelect,
  });
}
