"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUser = exports.getUsers = void 0;
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const errors_1 = require("../utils/errors");
const getUsers = async (req, res) => {
    const users = await db_1.prisma.user.findMany({
        select: { id: true, email: true, role: true, isActive: true, createdAt: true }
    });
    res.status(200).json({ status: 'success', data: users });
};
exports.getUsers = getUsers;
const getUser = async (req, res) => {
    const { id } = req.params;
    // Protect against viewing other users if not ADMIN
    if (req.user?.role !== 'ADMIN' && req.user?.userId !== id) {
        throw new errors_1.ForbiddenError('You can only view your own profile');
    }
    const user = await db_1.prisma.user.findUnique({
        where: { id },
        select: { id: true, email: true, role: true, isActive: true, createdAt: true }
    });
    if (!user) {
        throw new errors_1.NotFoundError('User not found');
    }
    res.status(200).json({ status: 'success', data: user });
};
exports.getUser = getUser;
const createUser = async (req, res) => {
    const { email, password, role = 'VIEWER', isActive = true } = req.body;
    const existingUser = await db_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new errors_1.BadRequestError('User already exists');
    }
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await db_1.prisma.user.create({
        data: { email, passwordHash, role, isActive },
        select: { id: true, email: true, role: true, isActive: true, createdAt: true }
    });
    res.status(201).json({ status: 'success', data: user });
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { email, role, isActive } = req.body;
    const user = await db_1.prisma.user.findUnique({ where: { id } });
    if (!user) {
        throw new errors_1.NotFoundError('User not found');
    }
    const updateData = {};
    if (email !== undefined)
        updateData.email = email;
    if (role !== undefined)
        updateData.role = role;
    if (isActive !== undefined)
        updateData.isActive = isActive;
    const updatedUser = await db_1.prisma.user.update({
        where: { id },
        data: updateData,
        select: { id: true, email: true, role: true, isActive: true, createdAt: true }
    });
    res.status(200).json({ status: 'success', data: updatedUser });
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    const { id } = req.params;
    const user = await db_1.prisma.user.findUnique({ where: { id } });
    if (!user) {
        throw new errors_1.NotFoundError('User not found');
    }
    if (user.id === req.user?.userId) {
        throw new errors_1.BadRequestError('Cannot delete yourself');
    }
    // Hard delete (could be soft delete, but hard delete is usually fine for a demo)
    await db_1.prisma.user.delete({ where: { id } });
    res.status(204).send();
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=user.controller.js.map