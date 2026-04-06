import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/db';
import { NotFoundError, ForbiddenError, BadRequestError } from '../utils/errors';

export const getUsers = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, role: true, isActive: true, createdAt: true }
  });
  res.status(200).json({ status: 'success', data: users });
};

export const getUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  // Protect against viewing other users if not ADMIN
  if (req.user?.role !== 'ADMIN' && req.user?.userId !== id) {
    throw new ForbiddenError('You can only view your own profile');
  }

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true, role: true, isActive: true, createdAt: true }
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  res.status(200).json({ status: 'success', data: user });
};

export const createUser = async (req: Request, res: Response) => {
  const { email, password, role = 'VIEWER', isActive = true } = req.body;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new BadRequestError('User already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, passwordHash, role, isActive },
    select: { id: true, email: true, role: true, isActive: true, createdAt: true }
  });

  res.status(201).json({ status: 'success', data: user });
};

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { email, role, isActive } = req.body;

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new NotFoundError('User not found');
  }

  const updateData: any = {};
  if (email !== undefined) updateData.email = email;
  if (role !== undefined) updateData.role = role;
  if (isActive !== undefined) updateData.isActive = isActive;

  const updatedUser = await prisma.user.update({
    where: { id },
    data: updateData,
    select: { id: true, email: true, role: true, isActive: true, createdAt: true }
  });

  res.status(200).json({ status: 'success', data: updatedUser });
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (user.id === req.user?.userId) {
    throw new BadRequestError('Cannot delete yourself');
  }

  // Hard delete (could be soft delete, but hard delete is usually fine for a demo)
  await prisma.user.delete({ where: { id } });

  res.status(204).send();
};
