import path from 'path';
import crypto from 'crypto';
import { getMinioClient } from '../config/minio';
import { env } from '../config/env';
import prisma from '../prisma';
import { NotFoundError } from '../middleware/error.middleware';
import { parsePaginationQuery } from '../helpers/pagination';
import { Request } from 'express';

export interface UploadedFileInfo {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

/**
 * Generate a unique filename with hash prefix to avoid collisions.
 */
function generateFilename(originalname: string): string {
  const ext = path.extname(originalname).toLowerCase();
  const baseName = path.basename(originalname, ext);
  const sanitizedBase = baseName
    .replace(/[^a-zA-Z0-9-_]/g, '_')
    .toLowerCase()
    .slice(0, 50);
  const hash = crypto.randomBytes(8).toString('hex');
  const timestamp = Date.now();
  return `${sanitizedBase}_${timestamp}_${hash}${ext}`;
}

/**
 * Get the full public URL for a stored file.
 */
function getFileUrl(filename: string): string {
  return `${env.MINIO_BASE_URL}/${env.MINIO_BUCKET}/${filename}`;
}

/**
 * Upload a file buffer to MinIO and save the record to the database.
 */
export async function uploadMedia(file: UploadedFileInfo): Promise<object> {
  const client = getMinioClient();
  const filename = generateFilename(file.originalname);
  const ext = path.extname(file.originalname).toLowerCase();

  // Upload to MinIO
  await client.putObject(
    env.MINIO_BUCKET,
    filename,
    file.buffer,
    file.size,
    { 'Content-Type': file.mimetype }
  );

  const url = getFileUrl(filename);
  const sizeInKb = parseFloat((file.size / 1024).toFixed(2));
  const hash = crypto
    .createHash('md5')
    .update(file.buffer)
    .digest('hex');

  // Save to database
  const media = await prisma.media.create({
    data: {
      name: file.originalname,
      hash,
      ext,
      mime: file.mimetype,
      size: sizeInKb,
      url,
      provider: 'minio',
      providerMetadata: { bucket: env.MINIO_BUCKET, filename },
    },
  });

  return media;
}

/**
 * List all media records with pagination.
 */
export async function listMedia(query: Request['query']) {
  const { page, pageSize, skip, take } = parsePaginationQuery(query);

  const [data, total] = await Promise.all([
    prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    }),
    prisma.media.count(),
  ]);

  return { data, total, page, pageSize };
}

/**
 * Delete a media record from both MinIO and the database.
 */
export async function deleteMedia(id: number): Promise<{ message: string }> {
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) throw new NotFoundError(`Media with id ${id} not found`);

  // Extract filename from providerMetadata or URL
  const metadata = media.providerMetadata as
    | { bucket?: string; filename?: string }
    | null;
  const filename = metadata?.filename;

  if (filename) {
    try {
      const client = getMinioClient();
      await client.removeObject(env.MINIO_BUCKET, filename);
    } catch (err) {
      console.error(`Failed to delete file from MinIO: ${filename}`, err);
      // Continue with DB deletion even if MinIO deletion fails
    }
  }

  await prisma.media.delete({ where: { id } });
  return { message: 'Media deleted successfully' };
}
