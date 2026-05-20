import * as Minio from 'minio';
import { env } from './env';

let minioClient: Minio.Client | null = null;

export function getMinioClient(): Minio.Client {
  if (!minioClient) {
    minioClient = new Minio.Client({
      endPoint: env.MINIO_ENDPOINT,
      port: env.MINIO_PORT,
      useSSL: env.MINIO_USE_SSL,
      accessKey: env.MINIO_ACCESS_KEY,
      secretKey: env.MINIO_SECRET_KEY,
    });
  }
  return minioClient;
}

export async function ensureBucketExists(): Promise<void> {
  const client = getMinioClient();
  const bucket = env.MINIO_BUCKET;

  try {
    const exists = await client.bucketExists(bucket);
    if (!exists) {
      await client.makeBucket(bucket, 'us-east-1');
      console.log(`Bucket "${bucket}" created successfully.`);
    }
  } catch (error) {
    console.error('Failed to ensure MinIO bucket exists:', error);
    throw error;
  }
}
