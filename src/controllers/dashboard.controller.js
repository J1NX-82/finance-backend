"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTrends = exports.getRecent = exports.getCategories = exports.getSummary = void 0;
const express_1 = require("express");
const db_1 = require("../config/db");
const getSummary = async (req, res) => {
    const records = await db_1.prisma.record.findMany({
        select: { amount: true, type: true }
    });
    let totalIncome = 0;
    let totalExpense = 0;
    records.forEach((record) => {
        if (record.type === 'INCOME')
            totalIncome += record.amount;
        else if (record.type === 'EXPENSE')
            totalExpense += record.amount;
    });
    res.status(200).json({
        status: 'success',
        data: {
            totalIncome,
            totalExpense,
            netBalance: totalIncome - totalExpense
        }
    });
};
exports.getSummary = getSummary;
const getCategories = async (req, res) => {
    const records = await db_1.prisma.record.findMany({
        select: { amount: true, type: true, category: true }
    });
    const categoryTotals = {};
    records.forEach((record) => {
        if (!categoryTotals[record.category]) {
            categoryTotals[record.category] = { income: 0, expense: 0 };
        }
        if (record.type === 'INCOME') {
            categoryTotals[record.category].income += record.amount;
        }
        else {
            categoryTotals[record.category].expense += record.amount;
        }
    });
    res.status(200).json({ status: 'success', data: categoryTotals });
};
exports.getCategories = getCategories;
const getRecent = async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 5;
    const recentRecords = await db_1.prisma.record.findMany({
        orderBy: { date: 'desc' },
        take: limit
    });
    res.status(200).json({ status: 'success', data: recentRecords });
};
exports.getRecent = getRecent;
const getTrends = async (req, res) => {
    // Aggregate by Year-Month (e.g., 2024-01)
    const records = await db_1.prisma.record.findMany({
        select: { amount: true, type: true, date: true }
    });
    const trends = {};
    records.forEach((record) => {
        const d = new Date(record.date);
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        if (!trends[monthKey]) {
            trends[monthKey] = { income: 0, expense: 0 };
        }
        if (record.type === 'INCOME') {
            trends[monthKey].income += record.amount;
        }
        else {
            trends[monthKey].expense += record.amount;
        }
    });
    res.status(200).json({ status: 'success', data: trends });
};
exports.getTrends = getTrends;
//# sourceMappingURL=dashboard.controller.js.map