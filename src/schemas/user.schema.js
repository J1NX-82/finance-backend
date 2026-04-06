"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userIdSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email('Invalid email format'),
        password: zod_1.z.string().min(6, 'Password must be at least 6 characters long'),
        role: zod_1.z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional(),
        isActive: zod_1.z.boolean().optional()
    }),
});
exports.updateUserSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid user ID'),
    }),
    body: zod_1.z.object({
        email: zod_1.z.string().email('Invalid email format').optional(),
        role: zod_1.z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional(),
        isActive: zod_1.z.boolean().optional()
    }).refine(data => Object.keys(data).length > 0, {
        message: "At least one field must be provided to update",
    }),
});
exports.userIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid user ID'),
    }),
});
//# sourceMappingURL=user.schema.js.map