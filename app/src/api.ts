// Talking to the course API. Nothing here touches React: plain async functions.

import { API } from './config';
import type { Sauna } from './types';

type Page = { items: Sauna[]; next: string | null; total: number };

/** Thrown after the 429 retries ran out, so the page can say "busy" instead of "broken". */
export class BusyError extends Error {
  constructor() {
    super('busy');
    this.name = 'BusyError';
  }
}

/** Waits, but stops at once when the request is cancelled. */
function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

/** fetch + the 429 rule (wait Retry-After, try again, give up) + res.ok + JSON. */
async function getJSON<T>(url: URL, signal: AbortSignal, attempts = 4): Promise<T> {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const res = await fetch(url, { signal });
    if (res.status === 429) {
      if (attempt === attempts) throw new BusyError();
      const seconds = Number(res.headers.get('Retry-After')) || 2;
      await sleep(Math.min(seconds, 10) * 1000, signal);
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<T>;
  }
  throw new BusyError();
}

/** Every sauna: follows the API's cursor until there is no next page. */
export async function getSaunas(customer: number, signal: AbortSignal): Promise<Sauna[]> {
  const all: Sauna[] = [];
  let cursor: string | null = null;
  do {
    const url = new URL(API + '/items');
    url.searchParams.set('customer', String(customer));
    url.searchParams.set('limit', '50');
    if (cursor) url.searchParams.set('cursor', cursor);
    const page: Page = await getJSON<Page>(url, signal);
    if (Array.isArray(page.items)) all.push(...page.items);
    cursor = page.next ?? null;
  } while (cursor);
  return all;
}
