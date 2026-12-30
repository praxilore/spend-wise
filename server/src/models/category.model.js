import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  icon: { type: String, required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
}, { timestamps: true });
schema.index({ user: 1, type: 1, name: 1 }, { unique: true });
export const Category = mongoose.model('Category', schema);
