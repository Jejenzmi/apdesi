import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../prisma';
import { env } from '../config/env';
import {
  RegisterInput,
  LoginInput,
  ChangePasswordInput,
} from '../validators/auth.validator';
import {
  ConflictError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '../middleware/error.middleware';
import { Role } from '@prisma/client';

const SALT_ROUNDS = 12;

function signToken(userId: number, role: Role): string {
  return jwt.sign({ userId, role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as jwt.SignOptions);
}

function sanitizeUser(user: {
  id: number;
  documentId: string;
  username: string;
  email: string;
  role: Role;
  confirmed: boolean;
  blocked: boolean;
  provider: string;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: user.id,
    documentId: user.documentId,
    username: user.username,
    email: user.email,
    role: user.role,
    confirmed: user.confirmed,
    blocked: user.blocked,
    provider: user.provider,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function register(input: RegisterInput) {
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: input.email }, { username: input.username }],
    },
  });

  if (existingUser) {
    if (existingUser.email === input.email) {
      throw new ConflictError('Email address is already in use');
    }
    throw new ConflictError('Username is already taken');
  }

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      username: input.username,
      email: input.email,
      password: hashedPassword,
      role: input.role as Role,
      confirmed: true, // Auto-confirm for now; add email verification later
    },
  });

  const token = signToken(user.id, user.role);

  return {
    jwt: token,
    user: sanitizeUser(user),
  };
}

export async function login(input: LoginInput) {
  // Allow login with email or username
  const user = await prisma.user.findFirst({
    where: {
      OR: [{ email: input.identifier }, { username: input.identifier }],
    },
  });

  if (!user) {
    throw new UnauthorizedError('Invalid identifier or password');
  }

  if (user.blocked) {
    throw new UnauthorizedError('Your account has been blocked');
  }

  const isPasswordValid = await bcrypt.compare(input.password, user.password);
  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid identifier or password');
  }

  const token = signToken(user.id, user.role);

  return {
    jwt: token,
    user: sanitizeUser(user),
  };
}

export async function getMe(userId: number) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      documentId: true,
      username: true,
      email: true,
      role: true,
      confirmed: true,
      blocked: true,
      provider: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  return user;
}

export async function changePassword(
  userId: number,
  input: ChangePasswordInput
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  const isCurrentPasswordValid = await bcrypt.compare(
    input.currentPassword,
    user.password
  );

  if (!isCurrentPasswordValid) {
    throw new ValidationError('Current password is incorrect');
  }

  if (input.newPassword === input.currentPassword) {
    throw new ValidationError(
      'New password must be different from current password'
    );
  }

  const hashedNewPassword = await bcrypt.hash(input.newPassword, SALT_ROUNDS);

  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedNewPassword },
  });

  return { message: 'Password changed successfully' };
}
