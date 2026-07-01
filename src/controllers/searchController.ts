import type { Request, Response } from 'express';
import * as searchService from '../services/searchService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const search = asyncHandler(async (req: Request, res: Response) => {
  const results = await searchService.search(req.body.intent, req.body.metadata);
  res.status(200).json(results);
});
