import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { JwtUser } from '../entities/types';

export type AuthedRequest = Request & { user?: JwtUser; rawBody?: Buffer };

const publicPrefixes = ['/register', '/login', '/chat', '/public', '/payment/webhook', '/health'];

export function authMiddleware(req: AuthedRequest, res: Response, next: NextFunction) {
  const isPublic = publicPrefixes.some((prefix) => req.path.startsWith(prefix));
  if (isPublic) return next();

  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing token' });
  }

  try {
    const token = header.slice(7);
    const decoded = jwt.verify(token, env.jwtSecret) as {
      sub: string;
      email: string;
    };
    req.user = { userId: decoded.sub, email: decoded.email };
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}
