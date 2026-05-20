import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import prisma from '../prisma';
import { formatError } from '../helpers/response';
import { Role } from '@prisma/client';

export interface JwtPayload {
  userId: number;
  role: Role;
}

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        documentId: string;
        username: string;
        email: string;
        role: Role;
        confirmed: boolean;
        blocked: boolean;
      };
    }
  }
}

/**
 * Private helper: verify JWT, fetch user from DB, attach to req.user.
 * Returns true on success; sends error response and returns false on failure.
 */
async function resolveUserFromRequest(
  req: Request,
  res: Response
): Promise<boolean> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res
      .status(401)
      .json(formatError(401, 'UnauthorizedError', 'No token provided'));
    return false;
  }

  const token = authHeader.split(' ')[1];

  let decoded: JwtPayload;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
  } catch {
    res
      .status(401)
      .json(formatError(401, 'UnauthorizedError', 'Invalid or expired token'));
    return false;
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: {
      id: true,
      documentId: true,
      username: true,
      email: true,
      role: true,
      confirmed: true,
      blocked: true,
    },
  });

  if (!user) {
    res
      .status(401)
      .json(formatError(401, 'UnauthorizedError', 'User not found'));
    return false;
  }

  if (user.blocked) {
    res
      .status(403)
      .json(formatError(403, 'ForbiddenError', 'Your account has been blocked'));
    return false;
  }

  req.user = user;
  return true;
}

/**
 * Require any authenticated user (any role).
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authenticated = await resolveUserFromRequest(req, res);
    if (authenticated) next();
  } catch (error) {
    next(error);
  }
}

/**
 * Require ADMIN or SUPER_ADMIN role.
 */
export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authenticated = await resolveUserFromRequest(req, res);
    if (!authenticated) return;

    if (req.user!.role !== 'ADMIN' && req.user!.role !== 'SUPER_ADMIN') {
      res
        .status(403)
        .json(formatError(403, 'ForbiddenError', 'Admin access required'));
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Require SUPER_ADMIN role only.
 */
export async function requireSuperAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authenticated = await resolveUserFromRequest(req, res);
    if (!authenticated) return;

    if (req.user!.role !== 'SUPER_ADMIN') {
      res
        .status(403)
        .json(formatError(403, 'ForbiddenError', 'Super admin access required'));
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
}
