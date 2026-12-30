import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/http.js';

export function requireAuth(req, res, next) {
  try {
    req.userId = jwt.verify(req.cookies.token, env.jwtSecret).id;
    next();
  } catch {
    next(new AppError(401, 'Please log in'));
  }
}
// CSRF guard: reject writes coming from other origins
export function checkOrigin(req, res, next) {
  const { origin } = req.headers;
  if (req.method !== 'GET' && origin && origin !== env.clientUrl) return next(new AppError(403, 'Origin not allowed'));
  next();
}
