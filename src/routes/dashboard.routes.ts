import { Router } from 'express';
import { getSummary, getCategories, getRecent, getTrends } from '../controllers/dashboard.controller';
import { authenticate, requireRole } from '../middlewares/auth';

export const dashboardRoutes = Router();

// Protect all dashboard routes
dashboardRoutes.use(authenticate);
dashboardRoutes.use(requireRole(['ADMIN', 'ANALYST', 'VIEWER']));

dashboardRoutes.get('/summary', getSummary);
dashboardRoutes.get('/categories', getCategories);
dashboardRoutes.get('/recent', getRecent);
dashboardRoutes.get('/trends', getTrends);
