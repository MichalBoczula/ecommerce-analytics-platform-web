import { expect, it } from 'vitest';
import { mapProposal } from '../../src/app/features/questions/infrastructure/mappers/proposal';
import { toRequest } from '../../src/app/features/analysis/infrastructure/mappers/analysis-mapper';
import { defaultFilters } from '../../src/app/features/analysis/domain/model/analysis';
const valid = {
  status: 'ready',
  metric_revision: 'v1',
  candidate: toRequest(defaultFilters),
} as const;
it('round trips a proposal into the manual form', () =>
  expect(mapProposal(valid)).toEqual({
    kind: 'ready',
    filters: defaultFilters,
  }));
it.each([
  { start_date: '2026-02-30' },
  { currency: 'USD' },
  { group_by: ['city'] },
  { start_date: '2026-12-01' },
  { unknown: true },
])('rejects malformed candidate %o', (patch) =>
  expect(() =>
    mapProposal({
      ...valid,
      candidate: { ...valid.candidate, ...patch },
    } as typeof valid),
  ).toThrow(),
);
