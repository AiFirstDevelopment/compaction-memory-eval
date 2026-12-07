// Money is kept in integer cents.

/** Cents from a decimal amount, rounded to the nearest cent. */
export function toCents(amount) {
  return Math.round(amount * 100);
}

/** Splits cents into `parts` shares, in whole cents. TODO: how a half cent is rounded. */
export function shareCents(cents, parts) {
  throw new Error('money: shareCents is not implemented');
}

export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
