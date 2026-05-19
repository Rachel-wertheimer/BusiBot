import { NextFunction, Request, Response } from 'express';
import { logError } from '../utils/logger';

export function notFoundMiddleware(req: Request, res: Response) {
  logError('route.not_found', new Error('Route not found'), {
    method: req.method,
    path: req.originalUrl,
  });
  res.status(404).json({ message: `Cannot ${req.method} ${req.path}` });
}

export function unhandledErrorMiddleware(
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
) {
  logError('middleware.unhandled', error, { method: req.method, path: req.originalUrl });
  res.status(500).json({ message: 'Internal server error' });
}
