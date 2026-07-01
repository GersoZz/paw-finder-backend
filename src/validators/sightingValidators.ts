import { z } from 'zod';

export const createSightingSchema = {
  body: z.object({
    reportId: z.uuid().optional(),
    lat: z.coerce.number(),
    lng: z.coerce.number(),
    note: z.string().min(1).optional(),
  }),
};
