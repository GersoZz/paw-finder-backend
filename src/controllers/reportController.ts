import type { Request, Response } from 'express';
import * as reportService from '../services/reportService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { BadRequestError } from '../errors/index.js';

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new BadRequestError('Photo is required');

  const report = await reportService.createReport(req.user!.id, req.body, req.file.buffer);
  res.status(201).json(report);
});

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const reports = await reportService.listActiveReports();
  res.status(200).json(reports);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const report = await reportService.getReportById(req.params.id as string);
  res.status(200).json(report);
});

export const changeStatus = asyncHandler(async (req: Request, res: Response) => {
  const report = await reportService.changeStatus(req.params.id as string, req.user!.id, req.body.action);
  res.status(200).json(report);
});
