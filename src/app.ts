import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { env } from './config/env';
import { ensureBucketExists } from './config/minio';
import routes from './routes/index';
import {
  notFoundHandler,
  globalErrorHandler,
} from './middleware/error.middleware';
import prisma from './prisma';

const app = express();

// ─── Security & Logging ───────────────────────────────────────────────────────
app.use(helmet());

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ─── Body Parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── Trust proxy (for rate limiting behind reverse proxy) ────────────────────
app.set('trust proxy', 1);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api', routes);

// ─── Error Handlers ───────────────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(globalErrorHandler);

// ─── Server Bootstrap ─────────────────────────────────────────────────────────
async function bootstrap() {
  try {
    // Test DB connection
    await prisma.$connect();
    console.log('Database connection established.');

    // Ensure MinIO bucket exists
    try {
      await ensureBucketExists();
      console.log('MinIO bucket is ready.');
    } catch (err) {
      console.warn('MinIO is not available. File uploads will fail.', err);
    }

    // Start server
    app.listen(env.PORT, () => {
      console.log(
        `APDESI Backend running on port ${env.PORT} [${env.NODE_ENV}]`
      );
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received. Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

bootstrap();

export default app;
