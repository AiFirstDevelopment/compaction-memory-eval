import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount } from '../src/discount.js';

test('the loyalty discount takes 10% off', () => {
  assert.equal(applyDiscount(10000), 9000);
});
