import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCents, formatCents } from '../../src/money.js';

test('cents from dollars', () => assert.equal(toCents(12.34), 1234));
test('formats cents', () => assert.equal(formatCents(1999), '$19.99'));
