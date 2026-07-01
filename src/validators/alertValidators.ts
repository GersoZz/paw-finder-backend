import { z } from 'zod';

export const markViewedSchema = {
  params: z.object({
    reportId: z.uuid(),
  }),
};
