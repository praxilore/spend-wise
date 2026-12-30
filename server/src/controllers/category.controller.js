import mongoose from 'mongoose';
import { Category } from '../models/category.model.js';
import { categorySchema } from '../validators/schemas.js';
import { AppError } from '../utils/http.js';

export const list = async (req, res) => res.json(await Category.find({ user: req.userId }).sort('name'));
export const create = async (req, res) =>
  res.status(201).json(await Category.create({ ...categorySchema.parse(req.body), user: req.userId }));
export const remove = async (req, res) => {
  const { id } = req.params;
  const done = mongoose.isValidObjectId(id) && (await Category.findOneAndDelete({ _id: id, user: req.userId }));
  if (!done) throw new AppError(404, 'Not found');
  res.sendStatus(204);
};
