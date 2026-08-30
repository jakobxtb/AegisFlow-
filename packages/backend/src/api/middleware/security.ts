import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
export const helmetMiddleware = helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", 'data:', 'https:'], connectSrc: ["'self'"] } }, hsts: { maxAge: 31536000, includeSubDomains: true } });
export const corsMiddleware = cors({ origin: process.env.AEGISFLOW_CORS_ORIGIN || '*', credentials: true, maxAge: 86400 });
export const apiRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: parseInt(process.env.AEGISFLOW_RATE_LIMIT || '100'), standardHeaders: true, legacyHeaders: false, message: { success: false, error: 'Rate limit exceeded.' } });
export const eventRateLimit = rateLimit({ windowMs: 60 * 1000, max: parseInt(process.env.AEGISFLOW_EVENT_RATE_LIMIT || '60'), standardHeaders: true, legacyHeaders: false, message: { success: false, error: 'Event rate limit exceeded.' } });
export function bodyValidation(req: Request, res: Response, next: NextFunction): void {
  if ((req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') && req.headers['content-type'] && !req.headers['content-type'].includes('application/json')) { res.status(415).json({ success: false, error: 'Content-Type must be application/json' }); return; }
  next();
}
export function requestIdMiddleware(req: Request, _res: Response, next: NextFunction): void { req.headers['x-request-id'] = req.headers['x-request-id'] || `req-${Date.now()}-${Math.random().toString(36).slice(2,8)}`; next(); }
