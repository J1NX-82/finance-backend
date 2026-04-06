import { Router } from 'express';
import { getUsers, getUser, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { authenticate, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createUserSchema, updateUserSchema, userIdSchema } from '../schemas/user.schema';

export const userRoutes = Router();

// Protect all user routes
userRoutes.use(authenticate);

userRoutes.get('/', requireRole(['ADMIN']), getUsers);
userRoutes.get('/:id', validate(userIdSchema), requireRole(['ADMIN', 'ANALYST', 'VIEWER']), getUser);
userRoutes.post('/', requireRole(['ADMIN']), validate(createUserSchema), createUser);
userRoutes.put('/:id', requireRole(['ADMIN']), validate(updateUserSchema), updateUser);
userRoutes.delete('/:id', requireRole(['ADMIN']), validate(userIdSchema), deleteUser);
