import type { Request, Response } from 'express';
import * as sightingService from '../services/sightingService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { BadRequestError } from '../errors/index.js';

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new BadRequestError('Photo is required');

  const sighting = await sightingService.createSighting(req.body, req.file.buffer);
  res.status(201).json(sighting);
});
