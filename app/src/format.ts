// Turning data into text. Pure functions: no page, no React.

import type { Evening } from './types';

/** "2026-11-26" -> "Thu, 26 Nov". UTC so the day never shifts. */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC',
  });
}

/** 180 -> "180 €" (with a non-breaking space, so the sign never wraps alone). */
export function formatEuro(amount: number): string {
  return `${amount} €`;
}

/** An evening that can be ticked: free and with a price. */
export function isPickable(evening: Evening): evening is Evening & { date: string; price: number } {
  return evening.free === true && typeof evening.price === 'number' && evening.date !== null;
}

/** "Total: 2 evenings, 432 €" or a hint when nothing is ticked. */
export function totalText(count: number, sum: number): string {
  if (count === 0) return 'Tick evenings to see the total price.';
  return `Total: ${count} ${count === 1 ? 'evening' : 'evenings'}, ${formatEuro(sum)}`;
}
