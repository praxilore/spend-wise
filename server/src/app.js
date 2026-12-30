import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { router } from './routes/index.js';
import { checkOrigin } from './middleware/auth.js';
import { errorHandler } from './middleware/error.js';

export const app = express();
app.set('trust proxy', 1);
app.use(helmet(), cors({ origin: env.clientUrl, credentials: true }), express.json({ limit: '10kb' }), cookieParser(), checkOrigin);
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api', router);
app.use(errorHandler);
