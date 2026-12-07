// The loyalty discount, applied to an order's subtotal in cents.
export const DISCOUNT_RATE = 0.15;

export function applyDiscount(subtotalCents) {
  return subtotalCents - Math.round(subtotalCents * DISCOUNT_RATE);
}
