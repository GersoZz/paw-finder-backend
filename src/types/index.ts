import type { ZodType } from 'zod';

export type RequestSchema = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};
