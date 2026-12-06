import type { components } from '../../../../shared/infrastructure/analysis-schema';
import type { Filters, Result } from '../../domain/model/analysis';
export function toRequest(
  filters: Filters,
): components['schemas']['AnalysisRequest'] {
  return {
    metric: 'ordered_item_value',
    group_by: ['brand'],
    currency: filters.currency,
    start_date: filters.start,
    end_date_exclusive: filters.end,
  };
}
export function fromResponse(
  data: components['schemas']['AnalysisResponse'],
  filters: Filters,
): Result {
  const money = (v: unknown) => typeof v === 'string' && /^\d+\.\d{2}$/.test(v);
  if (
    data.currency !== filters.currency ||
    data.start_date !== filters.start ||
    data.end_date_exclusive !== filters.end ||
    data.metric !== 'ordered_item_value' ||
    data.group_by?.length !== 1 ||
    data.group_by[0] !== 'brand' ||
    typeof data.snapshot_id !== 'string' ||
    !data.snapshot_id ||
    typeof data.metric_revision !== 'string' ||
    !data.metric_revision ||
    typeof data.published_at !== 'string' ||
    !Number.isFinite(Date.parse(data.published_at)) ||
    !money(data.total) ||
    !Array.isArray(data.rows) ||
    !data.rows.every((r) => typeof r.brand === 'string' && money(r.value))
  )
    throw new Error('Invalid response');
  return {
    filters,
    snapshot: data.snapshot_id,
    publishedAt: data.published_at,
    revision: data.metric_revision,
    rows: data.rows,
    total: data.total,
  };
}
