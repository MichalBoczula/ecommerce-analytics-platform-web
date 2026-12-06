import type { components } from '../../../../shared/infrastructure/analysis-schema';
import {
  warnings,
  type Result,
  type Filters,
} from '../../domain/model/settlement';
type DTO = components['schemas']['SettlementResult'];
export function toRequest(
  f: Filters,
): components['schemas']['SettlementFilters'] {
  return {
    currency: f.currency,
    start_date: f.start,
    end_date_exclusive: f.end,
  };
}
function invalid(): never {
  throw new Error('Invalid settlement response');
}
function instant(value: string) {
  if (
    typeof value !== 'string' ||
    !/(Z|[+-]\d\d:\d\d)$/.test(value) ||
    !Number.isFinite(Date.parse(value))
  )
    invalid();
  return new Date(value).toISOString().replace('.000Z', 'Z');
}
export function fromResponse(input: unknown, f: Filters): Result {
  const d = input as DTO;
  if (
    d.metric_revision !== 'v1' ||
    typeof d.snapshot_id !== 'string' ||
    !/^[\w-]{1,64}$/.test(d.snapshot_id) ||
    d.currency !== f.currency ||
    d.start_date !== f.start ||
    d.end_date_exclusive !== f.end
  )
    invalid();
  const first = instant(d.source_window_start),
    last = instant(d.source_window_end),
    published = instant(d.published_at);
  if (
    Date.parse(first) > Date.parse(last) ||
    Date.parse(last) > Date.parse(published)
  )
    invalid();
  const {
    cohort_order_count: cohort,
    confirmed_order_count: confirmed,
    confirmed_amount: amount,
  } = d;
  const { completed, outstanding, missing, generating, failed } = d.invoices;
  if (
    ![
      cohort,
      confirmed,
      completed,
      outstanding,
      missing,
      generating,
      failed,
    ].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    confirmed > cohort ||
    confirmed !== completed + outstanding ||
    outstanding !== missing + generating + failed ||
    typeof amount !== 'string' ||
    !/^\d{1,36}\.\d{2}$/.test(amount) ||
    (confirmed === 0
      ? amount !== '0.00'
      : BigInt(amount.replace('.', '')) < BigInt(confirmed))
  )
    invalid();
  const seen = new Set<string>();
  return {
    filters: { ...f },
    snapshot: d.snapshot_id,
    revision: d.metric_revision,
    first,
    last,
    published,
    cohort,
    confirmed,
    amount,
    invoices: { completed, outstanding, missing, generating, failed },
    warnings: d.warnings.map(({ code, order_count: count }) => {
      if (
        typeof code !== 'string' ||
        !Object.prototype.hasOwnProperty.call(warnings, code) ||
        seen.has(code) ||
        !Number.isSafeInteger(count) ||
        count < 1
      )
        invalid();
      seen.add(code);
      return { code, count };
    }),
  };
}
