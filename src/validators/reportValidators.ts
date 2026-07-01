import { z } from 'zod';

export const createReportSchema = {
  body: z.object({
    name: z.string().min(1),
    species: z.string().min(1),
    breed: z.string().min(1).optional(),
    color: z.string().min(1).optional(),
    description: z.string().min(1),
    lat: z.coerce.number(),
    lng: z.coerce.number(),
  }),
};

export const reportIdSchema = {
  params: z.object({
    id: z.uuid(),
  }),
};

export const changeStatusSchema = {
  params: z.object({
    id: z.uuid(),
  }),
  body: z.object({
    action: z.enum(['spotted', 'reunited', 'close']),
  }),
};
