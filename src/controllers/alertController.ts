import type { Request, Response } from 'express';
import * as alertService from '../services/alertService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const list = asyncHandler(async (req: Request, res: Response) => {
  const alerts = await alertService.listAlerts(req.user!.id);
  res.status(200).json(alerts);
});

export const markViewed = asyncHandler(async (req: Request, res: Response) => {
  await alertService.markAlertViewed(req.user!.id, req.params.reportId as string);
  res.status(200).json({ viewed: true });
});
