import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { formatError } from '../helpers/response';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public name: string,
    message: string
  ) {
    super(message);
    this.name = name;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(404, 'NotFoundError', message);
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation failed') {
    super(400, 'ValidationError', message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, 'UnauthorizedError', message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, 'ForbiddenError', message);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource already exists') {
    super(409, 'ConflictError', message);
  }
}

/**
 * 404 handler — must be mounted after all routes.
 */
export function notFoundHandler(req: Request, res: Response): void {
  res
    .status(404)
    .json(
      formatError(404, 'NotFoundError', `Route ${req.method} ${req.path} not found`)
    );
}

/**
 * Global error handler — must be mounted last with 4 arguments.
 */
export function globalErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void {
  // Zod validation errors
  if (err instanceof ZodError) {
    const message = err.errors
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join('; ');
    res.status(400).json(formatError(400, 'ValidationError', message));
    return;
  }

  // Custom application errors
  if (err instanceof AppError) {
    res
      .status(err.statusCode)
      .json(formatError(err.statusCode, err.name, err.message));
    return;
  }

  // Prisma unique constraint violation
  if (
    err instanceof Error &&
    'code' in err &&
    (err as NodeJS.ErrnoException).code === 'P2002'
  ) {
    res
      .status(409)
      .json(formatError(409, 'ConflictError', 'A record with that value already exists'));
    return;
  }

  // Prisma record not found
  if (
    err instanceof Error &&
    'code' in err &&
    (err as NodeJS.ErrnoException).code === 'P2025'
  ) {
    res.status(404).json(formatError(404, 'NotFoundError', 'Record not found'));
    return;
  }

  // Generic server error
  console.error('[GlobalErrorHandler]', err);
  res
    .status(500)
    .json(
      formatError(
        500,
        'InternalServerError',
        process.env.NODE_ENV === 'production'
          ? 'An unexpected error occurred'
          : err instanceof Error
          ? err.message
          : 'Unknown error'
      )
    );
}
