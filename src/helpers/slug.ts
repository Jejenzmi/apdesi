import slugify from 'slugify';
import prisma from '../prisma';

const MAX_SLUG_RETRIES = 100;

export function createSlug(input: string): string {
  return slugify(input, {
    lower: true,
    strict: true,
    trim: true,
    locale: 'id',
  });
}

/**
 * Generate a unique slug for Article, ensuring no collision in the DB.
 * Appends a numeric suffix if the base slug already exists.
 */
export async function generateUniqueArticleSlug(
  title: string,
  excludeId?: number
): Promise<string> {
  const base = createSlug(title);
  let slug = base;

  for (let counter = 1; counter <= MAX_SLUG_RETRIES; counter++) {
    const existing = await prisma.article.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) {
      return slug;
    }

    slug = `${base}-${counter}`;
  }

  // Fallback: append timestamp to guarantee uniqueness
  return `${base}-${Date.now()}`;
}

/**
 * Generate a unique slug for Category.
 */
export async function generateUniqueCategorySlug(
  name: string,
  excludeId?: number
): Promise<string> {
  const base = createSlug(name);
  let slug = base;

  for (let counter = 1; counter <= MAX_SLUG_RETRIES; counter++) {
    const existing = await prisma.category.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) {
      return slug;
    }

    slug = `${base}-${counter}`;
  }

  return `${base}-${Date.now()}`;
}

/**
 * Generate a unique slug for DesaEntry.
 */
export async function generateUniqueDesaSlug(
  name: string,
  excludeId?: number
): Promise<string> {
  const base = createSlug(name);
  let slug = base;

  for (let counter = 1; counter <= MAX_SLUG_RETRIES; counter++) {
    const existing = await prisma.desaEntry.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) {
      return slug;
    }

    slug = `${base}-${counter}`;
  }

  return `${base}-${Date.now()}`;
}
