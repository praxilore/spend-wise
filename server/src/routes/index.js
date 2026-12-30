import { Router } from 'express';
import * as cat from '../controllers/category.controller.js';
import rateLimit from 'express-rate-limit';
import * as auth from '../controllers/auth.controller.js';
import * as tx from '../controllers/transaction.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler as h } from '../utils/http.js';

export const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 });
router.post('/auth/register', limiter, h(auth.register));
router.post('/auth/login', limiter, h(auth.login));
router.post('/auth/logout', h(auth.logout));
router.get('/auth/me', requireAuth, h(auth.me));
router.route('/transactions').all(requireAuth).get(h(tx.list)).post(h(tx.create));
router.route('/transactions/:id').all(requireAuth).patch(h(tx.update)).delete(h(tx.remove));
router.get('/analytics/summary', requireAuth, h(tx.summary));
router.route('/categories').all(requireAuth).get(h(cat.list)).post(h(cat.create));
router.delete('/categories/:id', requireAuth, h(cat.remove));
