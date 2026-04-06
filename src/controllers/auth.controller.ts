import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/db';
import { generateToken } from '../utils/jwt';
import { UnauthorizedError, BadRequestError } from '../utils/errors';

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new BadRequestError('User already exists');
  }

  // Count users to assign ADMIN to the first registered user
  const userCount = await prisma.user.count();
  const role = userCount === 0 ? 'ADMIN' : 'VIEWER';

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role
    }
  });

  const token = generateToken({ userId: user.id, role: user.role });

  res.status(201).json({
    status: 'success',
    data: {
        token,
        user: { id: user.id, email: user.email, role: user.role }
    }
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.isActive) {
    throw new UnauthorizedError('Invalid credentials or inactive account');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const token = generateToken({ userId: user.id, role: user.role });

  res.status(200).json({
    status: 'success',
    data: {
      token,
      user: { id: user.id, email: user.email, role: user.role }
    }
  });
};
