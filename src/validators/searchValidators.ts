import { z } from 'zod';
import { SearchIntent } from '../constants/searchIntent.js';

export const searchSchema = {
  body: z.object({
    intent: z.enum(SearchIntent),
    metadata: z
      .object({
        species: z.string().min(1).optional(),
        breed: z.string().min(1).optional(),
        color: z.string().min(1).optional(),
        lat: z.number().optional(),
        lng: z.number().optional(),
      })
      .default({}),
  }),
};
