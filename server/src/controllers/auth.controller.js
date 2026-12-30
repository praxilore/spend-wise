import jwt from 'jsonwebtoken';
import { env, cookieOptions } from '../config/env.js';
import * as auth from '../services/auth.service.js';
import { loginSchema, registerSchema } from '../validators/schemas.js';

const profile = ({ name, email }) => ({ name, email });
const startSession = (res, user) => {
  const token = jwt.sign({ id: user.id }, env.jwtSecret, { expiresIn: '1d' });
  res.cookie('token', token, { ...cookieOptions, maxAge: 864e5 }).json(profile(user));
};
export const register = async (req, res) => startSession(res, await auth.register(registerSchema.parse(req.body)));
export const login = async (req, res) => startSession(res, await auth.login(loginSchema.parse(req.body)));
export const logout = async (req, res) => res.clearCookie('token', cookieOptions).sendStatus(204);
export const me = async (req, res) => res.json(profile(await auth.getById(req.userId)));
