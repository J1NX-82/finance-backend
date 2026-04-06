import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { NotFoundError } from '../utils/errors';

export const getRecords = async (req: Request, res: Response) => {
  const { type, category, startDate, endDate, page = 1, limit = 10 } = req.query;

  const filters: any = {};
  if (type) filters.type = type;
  if (category) filters.category = category;
  if (startDate || endDate) {
    filters.date = {};
    if (startDate) filters.date.gte = new Date(startDate as string);
    if (endDate) filters.date.lte = new Date(endDate as string);
  }

  const take = Number(limit);
  const skip = (Number(page) - 1) * take;

  const [records, total] = await Promise.all([
    prisma.record.findMany({
      where: filters,
      orderBy: { date: 'desc' },
      take,
      skip,
    }),
    prisma.record.count({ where: filters })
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

export const getRecord = async (req: Request, res: Response) => {
  const { id } = req.params;

  const record = await prisma.record.findUnique({ where: { id } });
  if (!record) {
    throw new NotFoundError('Record not found');
  }

  res.status(200).json({ status: 'success', data: record });
};

export const createRecord = async (req: Request, res: Response) => {
  const { amount, type, category, date, notes } = req.body;

  const record = await prisma.record.create({
    data: { amount, type, category, date: new Date(date), notes }
  });

  res.status(201).json({ status: 'success', data: record });
};

export const updateRecord = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { amount, type, category, date, notes } = req.body;

  const record = await prisma.record.findUnique({ where: { id } });
  if (!record) {
    throw new NotFoundError('Record not found');
  }

  const updateData: any = {};
  if (amount !== undefined) updateData.amount = amount;
  if (type !== undefined) updateData.type = type;
  if (category !== undefined) updateData.category = category;
  if (date !== undefined) updateData.date = new Date(date);
  if (notes !== undefined) updateData.notes = notes;

  const updatedRecord = await prisma.record.update({
    where: { id },
    data: updateData
  });

  res.status(200).json({ status: 'success', data: updatedRecord });
};

export const deleteRecord = async (req: Request, res: Response) => {
  const { id } = req.params;

  const record = await prisma.record.findUnique({ where: { id } });
  if (!record) {
    throw new NotFoundError('Record not found');
  }

  await prisma.record.delete({ where: { id } });

  res.status(204).send();
};
