const isProd = process.env.NODE_ENV === 'production';
export const env = {
  isProd,
  port: Number(process.env.PORT) || 5001,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};
export const cookieOptions = { httpOnly: true, secure: isProd, sameSite: isProd ? 'none' : 'lax' };
