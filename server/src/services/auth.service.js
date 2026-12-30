import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { AppError } from '../utils/http.js';

export async function register({ password, ...data }) {
  return User.create({ ...data, password: await bcrypt.hash(password, 12) });
}
export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError(401, 'Wrong email or password');
  return user;
}
export async function getById(id) {
  const user = await User.findById(id);
  if (!user) throw new AppError(401, 'Please log in');
  return user;
}
