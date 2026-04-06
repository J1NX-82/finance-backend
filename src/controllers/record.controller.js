"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRecord = exports.updateRecord = exports.createRecord = exports.getRecord = exports.getRecords = void 0;
const express_1 = require("express");
const db_1 = require("../config/db");
const errors_1 = require("../utils/errors");
const getRecords = async (req, res) => {
    const { type, category, startDate, endDate, page = 1, limit = 10 } = req.query;
    const filters = {};
    if (type)
        filters.type = type;
    if (category)
        filters.category = category;
    if (startDate || endDate) {
        filters.date = {};
        if (startDate)
            filters.date.gte = new Date(startDate);
        if (endDate)
            filters.date.lte = new Date(endDate);
    }
    const take = Number(limit);
    const skip = (Number(page) - 1) * take;
    const [records, total] = await Promise.all([
        db_1.prisma.record.findMany({
            where: filters,
            orderBy: { date: 'desc' },
            take,
            skip,
        }),
        db_1.prisma.record.count({ where: filters })
    ]);
    res.status(200).json({
        status: 'success',
        data: records,
        meta: {
            total,
            page: Number(page),
            limit: take,
            totalPages: Math.ceil(total / take)
        }
    });
};
exports.getRecords = getRecords;
const getRecord = async (req, res) => {
    const { id } = req.params;
    const record = await db_1.prisma.record.findUnique({ where: { id } });
    if (!record) {
        throw new errors_1.NotFoundError('Record not found');
    }
    res.status(200).json({ status: 'success', data: record });
};
exports.getRecord = getRecord;
const createRecord = async (req, res) => {
    const { amount, type, category, date, notes } = req.body;
    const record = await db_1.prisma.record.create({
        data: { amount, type, category, date: new Date(date), notes }
    });
    res.status(201).json({ status: 'success', data: record });
};
exports.createRecord = createRecord;
const updateRecord = async (req, res) => {
    const { id } = req.params;
    const { amount, type, category, date, notes } = req.body;
    const record = await db_1.prisma.record.findUnique({ where: { id } });
    if (!record) {
        throw new errors_1.NotFoundError('Record not found');
    }
    const updateData = {};
    if (amount !== undefined)
        updateData.amount = amount;
    if (type !== undefined)
        updateData.type = type;
    if (category !== undefined)
        updateData.category = category;
    if (date !== undefined)
        updateData.date = new Date(date);
    if (notes !== undefined)
        updateData.notes = notes;
    const updatedRecord = await db_1.prisma.record.update({
        where: { id },
        data: updateData
    });
    res.status(200).json({ status: 'success', data: updatedRecord });
};
exports.updateRecord = updateRecord;
const deleteRecord = async (req, res) => {
    const { id } = req.params;
    const record = await db_1.prisma.record.findUnique({ where: { id } });
    if (!record) {
        throw new errors_1.NotFoundError('Record not found');
    }
    await db_1.prisma.record.delete({ where: { id } });
    res.status(204).send();
};
exports.deleteRecord = deleteRecord;
//# sourceMappingURL=record.controller.js.map