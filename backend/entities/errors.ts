import { Response } from 'express';

type ControllerErrorOptions = {
  statusCode?: number;
  fallbackMessage: string;
  details?: Record<string, unknown>;
};

export function logError(scope: string, error: unknown, details?: Record<string, unknown>) {
  const err = error as { message?: string; stack?: string };
  const payload = {
    at: new Date().toISOString(),
    scope,
    message: err?.message || 'Unknown error',
    details,
    stack: err?.stack || null,
  };
  console.error('[APP_ERROR]', JSON.stringify(payload, null, 2));
}

export function handleControllerError(
  res: Response,
  scope: string,
  error: unknown,
  options: ControllerErrorOptions,
) {
  logError(scope, error, options.details);
  const err = error as { message?: string };
  return res.status(options.statusCode || 400).json({
    message: err?.message || options.fallbackMessage,
  });
}
