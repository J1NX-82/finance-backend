"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const validate_1 = require("../middlewares/validate");
const auth_schema_1 = require("../schemas/auth.schema");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/register', (0, validate_1.validate)(auth_schema_1.registerSchema), auth_controller_1.register);
exports.authRouter.post('/login', (0, validate_1.validate)(auth_schema_1.loginSchema), auth_controller_1.login);
//# sourceMappingURL=auth.routes.js.map