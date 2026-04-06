"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_1 = require("../middlewares/auth");
const validate_1 = require("../middlewares/validate");
const user_schema_1 = require("../schemas/user.schema");
exports.userRoutes = (0, express_1.Router)();
// Protect all user routes
exports.userRoutes.use(auth_1.authenticate);
exports.userRoutes.get('/', (0, auth_1.requireRole)(['ADMIN']), user_controller_1.getUsers);
exports.userRoutes.get('/:id', (0, validate_1.validate)(user_schema_1.userIdSchema), (0, auth_1.requireRole)(['ADMIN', 'ANALYST', 'VIEWER']), user_controller_1.getUser);
exports.userRoutes.post('/', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(user_schema_1.createUserSchema), user_controller_1.createUser);
exports.userRoutes.put('/:id', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(user_schema_1.updateUserSchema), user_controller_1.updateUser);
exports.userRoutes.delete('/:id', (0, auth_1.requireRole)(['ADMIN']), (0, validate_1.validate)(user_schema_1.userIdSchema), user_controller_1.deleteUser);
//# sourceMappingURL=user.routes.js.map