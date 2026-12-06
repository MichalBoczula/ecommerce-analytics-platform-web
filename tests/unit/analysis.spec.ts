import { expect, it } from 'vitest';
import {
  barWidths,
  defaultFilters,
} from '../../src/app/features/analysis/domain/model/analysis';
import { toRequest } from '../../src/app/features/analysis/infrastructure/mappers/analysis-mapper';
it('maps exclusive dates to the API contract', () =>
  expect(toRequest(defaultFilters)).toEqual({
    metric: 'ordered_item_value',
    group_by: ['brand'],
    currency: 'PLN',
    start_date: '2026-11-01',
    end_date_exclusive: '2026-12-01',
  }));
it('scales exact values and handles zero', () => {
  expect(
    barWidths([
      { brand: 'A', value: '200.00' },
      { brand: 'B', value: '130.00' },
    ]),
  ).toEqual([100, 65]);
  expect(barWidths([{ brand: 'A', value: '0.00' }])).toEqual([0]);
});
