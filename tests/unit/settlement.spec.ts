import { expect, it } from 'vitest';
import dto from '../fixtures/settlement.json';
import { defaultFilters as f } from '../../src/app/features/analysis/domain/model/analysis';
import {
  fromResponse,
  toRequest,
} from '../../src/app/features/settlement/infrastructure/mappers/settlement-mapper';
it('sends only the three settlement filters and retains exact money', () => {
  expect(toRequest(f)).toEqual({
    start_date: f.start,
    end_date_exclusive: f.end,
    currency: f.currency,
  });
  const amount = '184467440737095516.14';
  expect(fromResponse({ ...dto, confirmed_amount: amount }, f)).toMatchObject({
    amount,
    cohort: 6,
    confirmed: 5,
    snapshot: 'C2',
    filters: f,
  });
});
it.each([
  { currency: 'EUR' },
  { start_date: '2026-10-01' },
  { metric_revision: 'v2' },
  { confirmed_amount: 400 },
  { confirmed_amount: '0.00' },
  { confirmed_order_count: 4 },
  { cohort_order_count: 2 },
  { invoices: { ...dto.invoices, missing: 2 } },
  { source_window_end: '2026-11-01T00:00:00Z' },
  { published_at: '2026-12-03' },
  { warnings: [{ code: 'other', order_count: 1 }] },
  { warnings: [{ code: 'amount_mismatch', order_count: 0 }] },
])('rejects inconsistent response %j', (patch) => {
  expect(() => fromResponse({ ...dto, ...patch }, f)).toThrow();
});
