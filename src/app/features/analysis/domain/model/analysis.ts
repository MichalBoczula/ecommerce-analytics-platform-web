export interface Filters {
  start: string;
  end: string;
  currency: 'PLN' | 'EUR';
}
export interface Result {
  filters: Filters;
  snapshot: string;
  publishedAt: string;
  revision: string;
  rows: { brand: string; value: string }[];
  total: string;
}
export type Failure = 'unavailable' | 'denied' | 'invalid' | 'connection';
export const defaultFilters: Filters = {
  start: '2026-11-01',
  end: '2026-12-01',
  currency: 'PLN',
};
export function barWidths(rows: Result['rows']) {
  const cents = rows.map((r) => BigInt(r.value.replace('.', '')));
  const max = cents.reduce((a, b) => (a > b ? a : b), 0n);
  return cents.map((n) => (max === 0n ? 0 : Number((n * 10000n) / max) / 100));
}
