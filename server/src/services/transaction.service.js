import mongoose from 'mongoose';
import { Transaction } from '../models/transaction.model.js';
import { AppError } from '../utils/http.js';

const PAGE_SIZE = 10;
const toDto = (t) => ({ ...t.toObject(), amount: t.amount / 100 });
const toDb = (d) => (d.amount === undefined ? d : { ...d, amount: Math.round(d.amount * 100) });
const owned = (user, id) => {
  if (!mongoose.isValidObjectId(id)) throw new AppError(404, 'Not found');
  return { _id: id, user };
};
const found = (doc) => { if (!doc) throw new AppError(404, 'Not found'); return doc; };

export async function list(user, { page, type, search }) {
  const filter = { user };
  if (type) filter.type = type;
  if (search) filter.description = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const [items, total] = await Promise.all([
    Transaction.find(filter).sort({ date: -1, _id: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE),
    Transaction.countDocuments(filter),
  ]);
  return { items: items.map(toDto), pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}
export const create = async (user, data) => toDto(await Transaction.create({ ...toDb(data), user }));
export const update = async (user, id, data) =>
  toDto(found(await Transaction.findOneAndUpdate(owned(user, id), toDb(data), { new: true })));
export const remove = async (user, id) => { found(await Transaction.findOneAndDelete(owned(user, id))); };

// Daily totals per category; the client derives cards, charts and calendar from these.
export async function summary(userId) {
  const rows = await Transaction.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId) } },
    { $group: {
      _id: { type: '$type', category: '$category', day: { $dateToString: { format: '%Y-%m-%d', date: '$date' } } },
      total: { $sum: '$amount' },
    } },
  ]);
  return rows.map((r) => ({ ...r._id, total: r.total / 100 }));
}
