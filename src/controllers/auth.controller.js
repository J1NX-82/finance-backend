"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const jwt_1 = require("../utils/jwt");
const errors_1 = require("../utils/errors");
const register = async (req, res) => {
    const { email, password } = req.body;
    const existingUser = await db_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new errors_1.BadRequestError('User already exists');
    }
    // Count users to assign ADMIN to the first registered user
    const userCount = await db_1.prisma.user.count();
    const role = userCount === 0 ? 'ADMIN' : 'VIEWER';
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await db_1.prisma.user.create({
        data: {
            email,
            passwordHash,
            role
        }
    });
    const token = (0, jwt_1.generateToken)({ userId: user.id, role: user.role });
    res.status(201).json({
        status: 'success',
        data: {
            token,
            user: { id: user.id, email: user.email, role: user.role }
        }
    });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await db_1.prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
        throw new errors_1.UnauthorizedError('Invalid credentials or inactive account');
    }
    const isPasswordValid = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!isPasswordValid) {
        throw new errors_1.UnauthorizedError('Invalid credentials');
    }
    const token = (0, jwt_1.generateToken)({ userId: user.id, role: user.role });
    res.status(200).json({
        status: 'success',
        data: {
            token,
            user: { id: user.id, email: user.email, role: user.role }
        }
    });
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map