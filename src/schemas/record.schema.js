"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryRecordsSchema = exports.recordIdSchema = exports.updateRecordSchema = exports.createRecordSchema = void 0;
const zod_1 = require("zod");
exports.createRecordSchema = zod_1.z.object({
    body: zod_1.z.object({
        amount: zod_1.z.number().positive('Amount must be positive'),
        type: zod_1.z.enum(['INCOME', 'EXPENSE']),
        category: zod_1.z.string().min(1, 'Category is required'),
        date: zod_1.z.string().datetime({ message: 'Must be a valid ISO 8601 date string' }),
        notes: zod_1.z.string().optional()
    }),
});
exports.updateRecordSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid record ID'),
    }),
    body: zod_1.z.object({
        amount: zod_1.z.number().positive('Amount must be positive').optional(),
        type: zod_1.z.enum(['INCOME', 'EXPENSE']).optional(),
        category: zod_1.z.string().min(1).optional(),
        date: zod_1.z.string().datetime().optional(),
        notes: zod_1.z.string().optional()
    }).refine(data => Object.keys(data).length > 0, {
        message: "At least one field must be provided to update",
    }),
});
exports.recordIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid record ID'),
    }),
});
exports.queryRecordsSchema = zod_1.z.object({
    query: zod_1.z.object({
        type: zod_1.z.enum(['INCOME', 'EXPENSE']).optional(),
        category: zod_1.z.string().optional(),
        startDate: zod_1.z.string().datetime().optional(),
        endDate: zod_1.z.string().datetime().optional(),
        page: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        limit: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
    })
});
//# sourceMappingURL=record.schema.js.map