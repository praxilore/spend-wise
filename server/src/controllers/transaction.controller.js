import * as service from '../services/transaction.service.js';
import { listSchema, transactionSchema } from '../validators/schemas.js';

export const list = async (req, res) => res.json(await service.list(req.userId, listSchema.parse(req.query)));
export const create = async (req, res) =>
  res.status(201).json(await service.create(req.userId, transactionSchema.parse(req.body)));
export const update = async (req, res) =>
  res.json(await service.update(req.userId, req.params.id, transactionSchema.partial().parse(req.body)));
export const remove = async (req, res) => {
  await service.remove(req.userId, req.params.id);
  res.sendStatus(204);
};
export const summary = async (req, res) => res.json(await service.summary(req.userId));
