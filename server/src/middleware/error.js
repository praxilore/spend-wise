import { ZodError } from 'zod';
export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) return res.status(400).json({ message: `${err.issues[0].path}: ${err.issues[0].message}` });
  if (err.code === 11000) return res.status(409).json({ message: 'That entry already exists' });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : err.message });
}
