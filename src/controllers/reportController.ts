import type { Request, Response } from 'express';
import * as reportService from '../services/reportService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { BadRequestError } from '../errors/index.js';

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new BadRequestError('Photo is required');

  const report = await reportService.createReport(req.user!.id, req.body, req.file.buffer);
  res.status(201).json(report);
});
