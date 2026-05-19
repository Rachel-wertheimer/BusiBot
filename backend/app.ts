import cors from 'cors';
import express from 'express';
import { authMiddleware } from './middleware/auth.middleware';
import { notFoundMiddleware, unhandledErrorMiddleware } from './middleware/error.middleware';
import { apiRouter } from './routes';

export const app = express();

app.use(cors());
app.use((req, _res, next) => {
  const [rawPath, rawQuery] = req.url.split('?');
  const normalizedPath =
    rawPath.replace(/%20+$/gi, '').replace(/\s+$/g, '').replace(/\/+$/g, '') || '/';
  if (normalizedPath !== rawPath) {
    req.url = rawQuery ? `${normalizedPath}?${rawQuery}` : normalizedPath;
    console.warn(`[ROUTE_NORMALIZED] ${rawPath} -> ${normalizedPath} (${req.method})`);
  }
  next();
});
app.use(
  express.json({
    verify: (req: any, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(authMiddleware);
app.use(apiRouter);
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));
app.use(notFoundMiddleware);
app.use(unhandledErrorMiddleware);
