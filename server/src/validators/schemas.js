import { z } from 'zod';
export const loginSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(8).max(72),
});
export const registerSchema = loginSchema.extend({ name: z.string().trim().min(2).max(60) });
export const transactionSchema = z.object({
  amount: z.number().positive().multipleOf(0.01).max(1e10),
  type: z.enum(['income', 'expense']),
  category: z.string().trim().min(1).max(40),
  description: z.string().trim().min(1).max(120),
  date: z.coerce.date(),
  notes: z.string().max(500).optional(),
});
export const listSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  type: z.enum(['', 'income', 'expense']).default(''),
  search: z.string().max(60).default(''),
});
export const categorySchema = z.object({
  name: z.string().trim().min(1).max(40),
  icon: z.string().trim().min(1).max(8),
  type: z.enum(['income', 'expense']),
});
