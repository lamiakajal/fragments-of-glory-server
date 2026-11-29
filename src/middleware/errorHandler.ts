import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError.js';

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(404, 'Route not found', 'NOT_FOUND'));
}

/**
 * Single place where errors become responses.
 * Unknown errors are logged but never leaked to the client.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // Express only treats a function as an error handler when it has 4 arguments.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });
    return;
  }

  console.error(err);
  res
    .status(500)
    .json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
}
