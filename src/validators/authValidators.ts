import { z } from 'zod';

export const registerSchema = {
  body: z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string().min(1),
  }),
};

export const loginSchema = {
  body: z.object({
    email: z.email(),
    password: z.string().min(1),
  }),
};
