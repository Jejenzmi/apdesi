import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import { generateUniqueDesaSlug } from '../helpers/slug';
import { CreateDesaInput, UpdateDesaInput } from '../validators/desa.validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';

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

// ─── Select: list / paginated ─────────────────────────────────────────────────

const desaSelect = {
  id: true,
  documentId: true,
  name: true,
  slug: true,
  province: true,
  regency: true,
  district: true,
  postalCode: true,
  population: true,
  area: true,
  foundedYear: true,
  villageHead: true,
  latitude: true,
  longitude: true,
  altitude: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  thumbnail: { select: mediaSelect },
  _count: { select: { potensis: true, gisFeatures: true } },
} satisfies Prisma.DesaEntrySelect;

// ─── Select: detail (includes potensis + gisFeatures) ────────────────────────

const desaDetailSelect = {
  id: true,
  documentId: true,
  name: true,
  slug: true,
  province: true,
  regency: true,
  district: true,
  postalCode: true,
  population: true,
  area: true,
  foundedYear: true,
  villageHead: true,
  description: true,
  latitude: true,
  longitude: true,
  altitude: true,
  geoJson: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  thumbnail: { select: mediaSelect },
  potensis: {
    where: { publishedAt: { not: null } },
    select: {
      id: true,
      documentId: true,
      type: true,
      title: true,
      description: true,
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
      thumbnail: { select: mediaSelect },
    },
  },
  gisFeatures: {
    where: { publishedAt: { not: null } },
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
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
    },
  },
} satisfies Prisma.DesaEntrySelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedDesa(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const search = query.search as string | undefined;
  const province = query.province as string | undefined;
  const regency = query.regency as string | undefined;
  const district = query.district as string | undefined;

  const where: Prisma.DesaEntryWhereInput = {
    publishedAt: { not: null },
    ...(search && { name: { contains: search, mode: 'insensitive' } }),
    ...(province && { province: { contains: province, mode: 'insensitive' } }),
    ...(regency && { regency: { contains: regency, mode: 'insensitive' } }),
    ...(district && { district: { contains: district, mode: 'insensitive' } }),
  };

  const [data, total] = await Promise.all([
    prisma.desaEntry.findMany({
      where,
      orderBy: { name: 'asc' },
      skip,
      take,
      select: desaSelect,
    }),
    prisma.desaEntry.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function getDesaBySlug(slug: string) {
  const desa = await prisma.desaEntry.findFirst({
    where: { slug, publishedAt: { not: null } },
    select: desaDetailSelect,
  });

  if (!desa) {
    throw new NotFoundError(`Desa with slug "${slug}" not found`);
  }

  return desa;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllDesa(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const search = query.search as string | undefined;
  const province = query.province as string | undefined;
  const regency = query.regency as string | undefined;
  const district = query.district as string | undefined;

  const where: Prisma.DesaEntryWhereInput = {
    ...(search && { name: { contains: search, mode: 'insensitive' } }),
    ...(province && { province: { contains: province, mode: 'insensitive' } }),
    ...(regency && { regency: { contains: regency, mode: 'insensitive' } }),
    ...(district && { district: { contains: district, mode: 'insensitive' } }),
  };

  const [data, total] = await Promise.all([
    prisma.desaEntry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: desaSelect,
    }),
    prisma.desaEntry.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function createDesa(input: CreateDesaInput) {
  const slug = input.slug
    ? await generateUniqueDesaSlug(input.slug)
    : await generateUniqueDesaSlug(input.name);

  const desa = await prisma.desaEntry.create({
    data: {
      name: input.name,
      slug,
      province: input.province,
      regency: input.regency,
      district: input.district,
      postalCode: input.postalCode ?? null,
      population: input.population ?? null,
      area: input.area ?? null,
      foundedYear: input.foundedYear ?? null,
      villageHead: input.villageHead ?? null,
      description: input.description !== undefined ? (input.description as Prisma.InputJsonValue) : Prisma.JsonNull,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      altitude: input.altitude ?? null,
      geoJson: input.geoJson !== undefined ? (input.geoJson as Prisma.InputJsonValue) : Prisma.JsonNull,
      thumbnailId: input.thumbnailId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: desaSelect,
  });

  return desa;
}

export async function updateDesa(id: number, input: UpdateDesaInput) {
  const existing = await prisma.desaEntry.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Desa with id ${id} not found`);

  let slug = existing.slug;
  if (input.name && input.name !== existing.name && !input.slug) {
    slug = await generateUniqueDesaSlug(input.name, id);
  } else if (input.slug && input.slug !== existing.slug) {
    slug = await generateUniqueDesaSlug(input.slug, id);
  }

  const desa = await prisma.desaEntry.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
      slug,
      ...(input.province !== undefined && { province: input.province }),
      ...(input.regency !== undefined && { regency: input.regency }),
      ...(input.district !== undefined && { district: input.district }),
      ...(input.postalCode !== undefined && { postalCode: input.postalCode }),
      ...(input.population !== undefined && { population: input.population }),
      ...(input.area !== undefined && { area: input.area }),
      ...(input.foundedYear !== undefined && { foundedYear: input.foundedYear }),
      ...(input.villageHead !== undefined && { villageHead: input.villageHead }),
      ...(input.description !== undefined && {
        description: input.description as Prisma.InputJsonValue,
      }),
      ...(input.latitude !== undefined && { latitude: input.latitude }),
      ...(input.longitude !== undefined && { longitude: input.longitude }),
      ...(input.altitude !== undefined && { altitude: input.altitude }),
      ...(input.geoJson !== undefined && {
        geoJson: input.geoJson as Prisma.InputJsonValue,
      }),
      ...(input.thumbnailId !== undefined && { thumbnailId: input.thumbnailId }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: desaSelect,
  });

  return desa;
}

export async function deleteDesa(id: number) {
  const existing = await prisma.desaEntry.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Desa with id ${id} not found`);

  await prisma.desaEntry.delete({ where: { id } });
  return { message: 'Desa deleted successfully' };
}

export async function publishDesa(id: number) {
  const existing = await prisma.desaEntry.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Desa with id ${id} not found`);

  return prisma.desaEntry.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: desaSelect,
  });
}

export async function unpublishDesa(id: number) {
  const existing = await prisma.desaEntry.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Desa with id ${id} not found`);

  return prisma.desaEntry.update({
    where: { id },
    data: { publishedAt: null },
    select: desaSelect,
  });
}
