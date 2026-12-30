import mongoose from 'mongoose';
import { app } from './app.js';
import { env } from './config/env.js';

if (!env.jwtSecret || !env.mongoUri) throw new Error('Set JWT_SECRET and MONGO_URI');
await mongoose.connect(env.mongoUri);
app.listen(env.port, () => console.log(`API on port ${env.port}`));
