import { Router } from 'express';
import { getRecords, getRecord, createRecord, updateRecord, deleteRecord } from '../controllers/record.controller';
import { authenticate, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createRecordSchema, updateRecordSchema, recordIdSchema, queryRecordsSchema } from '../schemas/record.schema';

export const recordRoutes = Router();

// Protect all record routes
recordRoutes.use(authenticate);

recordRoutes.get('/', requireRole(['ADMIN', 'ANALYST']), validate(queryRecordsSchema), getRecords);
recordRoutes.get('/:id', requireRole(['ADMIN', 'ANALYST']), validate(recordIdSchema), getRecord);
recordRoutes.post('/', requireRole(['ADMIN']), validate(createRecordSchema), createRecord);
recordRoutes.put('/:id', requireRole(['ADMIN']), validate(updateRecordSchema), updateRecord);
recordRoutes.delete('/:id', requireRole(['ADMIN']), validate(recordIdSchema), deleteRecord);
