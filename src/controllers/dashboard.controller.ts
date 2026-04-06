import { Request, Response } from 'express';
import { prisma } from '../config/db';

export const getSummary = async (req: Request, res: Response) => {
  const records = await prisma.record.findMany({
    select: { amount: true, type: true }
  });

  let totalIncome = 0;
  let totalExpense = 0;

  records.forEach((record: any) => {
    if (record.type === 'INCOME') totalIncome += record.amount;
    else if (record.type === 'EXPENSE') totalExpense += record.amount;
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

export const getCategories = async (req: Request, res: Response) => {
  const records = await prisma.record.findMany({
    select: { amount: true, type: true, category: true }
  });

  const categoryTotals: Record<string, { income: number; expense: number }> = {};

  records.forEach((record: any) => {
    if (!categoryTotals[record.category]) {
      categoryTotals[record.category] = { income: 0, expense: 0 };
    }
    if (record.type === 'INCOME') {
      categoryTotals[record.category].income += record.amount;
    } else {
      categoryTotals[record.category].expense += record.amount;
    }
  });

  res.status(200).json({ status: 'success', data: categoryTotals });
};

export const getRecent = async (req: Request, res: Response) => {
  const limit = req.query.limit ? Number(req.query.limit) : 5;
  const recentRecords = await prisma.record.findMany({
    orderBy: { date: 'desc' },
    take: limit
  });

  res.status(200).json({ status: 'success', data: recentRecords });
};

export const getTrends = async (req: Request, res: Response) => {
  // Aggregate by Year-Month (e.g., 2024-01)
  const records = await prisma.record.findMany({
    select: { amount: true, type: true, date: true }
  });

  const trends: Record<string, { income: number; expense: number }> = {};

  records.forEach((record: any) => {
    const d = new Date(record.date);
    const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

    if (!trends[monthKey]) {
      trends[monthKey] = { income: 0, expense: 0 };
    }

    if (record.type === 'INCOME') {
      trends[monthKey].income += record.amount;
    } else {
      trends[monthKey].expense += record.amount;
    }
  });

  res.status(200).json({ status: 'success', data: trends });
};
