import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import { generateUniqueCategorySlug } from '../helpers/slug';
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../validators/category.validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';

const categorySelect = {
  id: true,
  documentId: true,
  name: true,
  slug: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.CategorySelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedCategories(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const where: Prisma.CategoryWhereInput = {
    publishedAt: { not: null },
  };

  const [data, total] = await Promise.all([
    prisma.category.findMany({
      where,
      orderBy: { name: 'asc' },
      skip,
      take,
      select: categorySelect,
    }),
    prisma.category.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllCategories(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const [data, total] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: 'asc' },
      skip,
      take,
      select: categorySelect,
    }),
    prisma.category.count(),
  ]);

  return { data, total, page, pageSize };
}

export async function createCategory(input: CreateCategoryInput) {
  const slug = input.slug
    ? await generateUniqueCategorySlug(input.slug)
    : await generateUniqueCategorySlug(input.name);

  return prisma.category.create({
    data: {
      name: input.name,
      slug,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: categorySelect,
  });
}

export async function updateCategory(id: number, input: UpdateCategoryInput) {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Category with id ${id} not found`);

  let slug = existing.slug;
  if (input.name && input.name !== existing.name && !input.slug) {
    slug = await generateUniqueCategorySlug(input.name, id);
  } else if (input.slug && input.slug !== existing.slug) {
    slug = await generateUniqueCategorySlug(input.slug, id);
  }

  return prisma.category.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
      slug,
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: categorySelect,
  });
}

export async function deleteCategory(id: number) {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Category with id ${id} not found`);

  await prisma.category.delete({ where: { id } });
  return { message: 'Category deleted successfully' };
}

export async function publishCategory(id: number) {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Category with id ${id} not found`);

  return prisma.category.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: categorySelect,
  });
}

export async function unpublishCategory(id: number) {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Category with id ${id} not found`);

  return prisma.category.update({
    where: { id },
    data: { publishedAt: null },
    select: categorySelect,
  });
}
