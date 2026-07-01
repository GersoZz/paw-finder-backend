import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { BadRequestError } from '../errors/index.js';
import type { RequestSchema } from '../types/index.js';

export function validate(schema: RequestSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (schema.body) {
      const result = schema.body.safeParse(req.body);
      if (!result.success) throw new BadRequestError(z.prettifyError(result.error));
      req.body = result.data;
    }

    if (schema.params) {
      const result = schema.params.safeParse(req.params);
      if (!result.success) throw new BadRequestError(z.prettifyError(result.error));
      Object.assign(req.params, result.data);
    }

    if (schema.query) {
      const result = schema.query.safeParse(req.query);
      if (!result.success) throw new BadRequestError(z.prettifyError(result.error));
      Object.assign(req.query, result.data);
    }

    next();
  };
}
