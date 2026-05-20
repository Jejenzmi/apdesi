import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import {
  generateUniqueArticleSlug,
} from '../helpers/slug';
import {
  CreateArticleInput,
  UpdateArticleInput,
} from '../validators/article.validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';

// Select shape for fully populated article (with media objects)
const articleSelect = {
  id: true,
  documentId: true,
  title: true,
  slug: true,
  excerpt: true,
  content: true,
  views: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  author: {
    select: {
      id: true,
      documentId: true,
      username: true,
      email: true,
      role: true,
    },
  },
  category: {
    select: {
      id: true,
      documentId: true,
      name: true,
      slug: true,
      publishedAt: true,
    },
  },
  thumbnail: {
    select: {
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
    },
  },
} satisfies Prisma.ArticleSelect;

// ─── Public ───────────────────────────────────────────────────────────────────

export async function listPublishedArticles(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const sort = (query.sort as string) || 'publishedAt';
  const order = ((query.order as string) || 'desc') as 'asc' | 'desc';
  const search = query.search as string | undefined;
  const categorySlug = query.categorySlug as string | undefined;

  const allowedSortFields = [
    'publishedAt',
    'createdAt',
    'updatedAt',
    'title',
    'views',
  ];
  const sortField = allowedSortFields.includes(sort) ? sort : 'publishedAt';

  const where: Prisma.ArticleWhereInput = {
    publishedAt: { not: null },
    ...(search && {
      title: { contains: search, mode: 'insensitive' },
    }),
    ...(categorySlug && {
      category: { slug: categorySlug },
    }),
  };

  const [data, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy: { [sortField]: order },
      skip,
      take,
      select: articleSelect,
    }),
    prisma.article.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function getPublishedArticleById(id: number) {
  const article = await prisma.article.findFirst({
    where: { id, publishedAt: { not: null } },
    select: articleSelect,
  });

  if (!article) {
    throw new NotFoundError(`Article with id ${id} not found`);
  }

  return article;
}

export async function getArticleBySlug(slug: string) {
  const article = await prisma.article.findFirst({
    where: { slug, publishedAt: { not: null } },
    select: articleSelect,
  });

  if (!article) {
    throw new NotFoundError(`Article with slug "${slug}" not found`);
  }

  // Atomically increment views
  await prisma.article.update({
    where: { id: article.id },
    data: { views: { increment: 1 } },
  });

  return { ...article, views: article.views + 1 };
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function listAllArticles(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);
  const search = query.search as string | undefined;

  const where: Prisma.ArticleWhereInput = {
    ...(search && {
      title: { contains: search, mode: 'insensitive' },
    }),
  };

  const [data, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      select: articleSelect,
    }),
    prisma.article.count({ where }),
  ]);

  return { data, total, page, pageSize };
}

export async function createArticle(
  input: CreateArticleInput,
  authorId: number
) {
  const slug = input.slug
    ? await generateUniqueArticleSlug(input.slug)
    : await generateUniqueArticleSlug(input.title);

  const article = await prisma.article.create({
    data: {
      title: input.title,
      slug,
      excerpt: input.excerpt,
      content: input.content ?? Prisma.JsonNull,
      authorId,
      categoryId: input.categoryId ?? null,
      thumbnailId: input.thumbnailId ?? null,
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    },
    select: articleSelect,
  });

  return article;
}

export async function updateArticle(id: number, input: UpdateArticleInput) {
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Article with id ${id} not found`);

  let slug = existing.slug;
  if (input.title && input.title !== existing.title && !input.slug) {
    slug = await generateUniqueArticleSlug(input.title, id);
  } else if (input.slug && input.slug !== existing.slug) {
    slug = await generateUniqueArticleSlug(input.slug, id);
  }

  const article = await prisma.article.update({
    where: { id },
    data: {
      ...(input.title !== undefined && { title: input.title }),
      slug,
      ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
      ...(input.content !== undefined && {
        content: input.content ?? Prisma.JsonNull,
      }),
      ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
      ...(input.thumbnailId !== undefined && {
        thumbnailId: input.thumbnailId,
      }),
      ...(input.publishedAt !== undefined && {
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      }),
    },
    select: articleSelect,
  });

  return article;
}

export async function deleteArticle(id: number) {
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Article with id ${id} not found`);

  await prisma.article.delete({ where: { id } });
  return { message: 'Article deleted successfully' };
}

export async function publishArticle(id: number) {
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Article with id ${id} not found`);

  return prisma.article.update({
    where: { id },
    data: { publishedAt: new Date() },
    select: articleSelect,
  });
}

export async function unpublishArticle(id: number) {
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError(`Article with id ${id} not found`);

  return prisma.article.update({
    where: { id },
    data: { publishedAt: null },
    select: articleSelect,
  });
}
