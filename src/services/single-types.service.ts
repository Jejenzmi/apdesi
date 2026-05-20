import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { Prisma } from '@prisma/client';

type SingleTypeModel = 'tentang' | 'visi' | 'misi' | 'tugasPokok';

const SINGLETON_ID = 1;

function getModel(type: SingleTypeModel) {
  switch (type) {
    case 'tentang':
      return prisma.tentang;
    case 'visi':
      return prisma.visi;
    case 'misi':
      return prisma.misi;
    case 'tugasPokok':
      return prisma.tugasPokok;
  }
}

// ─── Public ───────────────────────────────────────────────────────────────────

export async function getPublishedSingleType(type: SingleTypeModel) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = getModel(type) as any;

  const record = await model.findUnique({
    where: { id: SINGLETON_ID },
  });

  if (!record || !record.publishedAt) {
    throw new NotFoundError(
      `${type} content is not available or has not been published yet`
    );
  }

  return record;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function getSingleType(type: SingleTypeModel) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = getModel(type) as any;

  const record = await model.findUnique({
    where: { id: SINGLETON_ID },
  });

  return record;
}

export async function upsertSingleType(
  type: SingleTypeModel,
  data: { text?: unknown; publishedAt?: string | null }
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = getModel(type) as any;

  const updateData: Record<string, unknown> = {};
  if (data.text !== undefined) {
    updateData['text'] = data.text === null ? Prisma.JsonNull : data.text;
  }
  if (data.publishedAt !== undefined) {
    updateData['publishedAt'] =
      data.publishedAt ? new Date(data.publishedAt) : null;
  }

  const record = await model.upsert({
    where: { id: SINGLETON_ID },
    update: updateData,
    create: {
      id: SINGLETON_ID,
      text: data.text === null || data.text === undefined
        ? Prisma.JsonNull
        : data.text,
      publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,
    },
  });

  return record;
}

export async function publishSingleType(type: SingleTypeModel) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = getModel(type) as any;

  return model.upsert({
    where: { id: SINGLETON_ID },
    update: { publishedAt: new Date() },
    create: {
      id: SINGLETON_ID,
      publishedAt: new Date(),
    },
  });
}

export async function unpublishSingleType(type: SingleTypeModel) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = getModel(type) as any;

  const existing = await model.findUnique({ where: { id: SINGLETON_ID } });
  if (!existing) {
    throw new NotFoundError(`${type} record does not exist yet`);
  }

  return model.update({
    where: { id: SINGLETON_ID },
    data: { publishedAt: null },
  });
}
