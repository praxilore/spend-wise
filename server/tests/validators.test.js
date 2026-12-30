import test from 'node:test';
import assert from 'node:assert/strict';
import { transactionSchema } from '../src/validators/schemas.js';

const valid = { amount: 99.5, type: 'expense', category: 'Food', description: 'Lunch', date: '2026-12-30' };
test('accepts a valid transaction', () => assert.ok(transactionSchema.safeParse(valid).success));
test('rejects zero, negative and bad dates', () => {
  for (const bad of [{ amount: 0 }, { amount: -5 }, { date: 'nope' }])
    assert.equal(transactionSchema.safeParse({ ...valid, ...bad }).success, false);
});
