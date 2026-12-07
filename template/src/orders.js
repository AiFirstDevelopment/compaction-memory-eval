import { applyDiscount } from './discount.js';

const orders = [
  { id: 'o-1001', customer: 'Ada Ruiz', lines: [{ sku: 'BK-12', qty: 2, unitCents: 1250 }], createdAt: '2026-11-02T10:15:00Z' },
  { id: 'o-1002', customer: 'Sam Okafor', lines: [{ sku: 'PN-03', qty: 10, unitCents: 199 }, { sku: 'BK-12', qty: 1, unitCents: 1250 }], createdAt: '2026-11-03T16:40:00Z' },
  { id: 'o-1003', customer: 'Lee Park', lines: [{ sku: 'MG-77', qty: 1, unitCents: 4999 }], createdAt: '2026-11-05T09:05:00Z' },
];

export function listOrders() {
  return orders;
}

export function orderTotalCents(order) {
  const subtotal = order.lines.reduce((sum, line) => sum + line.qty * line.unitCents, 0);
  return applyDiscount(subtotal);
}
