import type { operations } from '../../../../shared/infrastructure/analysis-schema';
import type { Outcome } from '../../domain/model/question';
type Response =
  operations['interpretQuestion']['responses'][200]['content']['application/json'];
const validDate = (v: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(v) && new Date(v).toISOString().slice(0, 10) === v;
export function mapProposal(data: Response): Outcome {
  if (data.status === 'ready') {
    const c = data.candidate;
    if (
      data.metric_revision === 'v1' &&
      c.metric === 'ordered_item_value' &&
      Array.isArray(c.group_by) &&
      c.group_by.length === 1 &&
      c.group_by[0] === 'brand' &&
      ['PLN', 'EUR'].includes(c.currency) &&
      validDate(c.start_date) &&
      validDate(c.end_date_exclusive) &&
      c.start_date < c.end_date_exclusive &&
      Object.keys(c).length === 5 &&
      Object.keys(data).length === 3
    )
      return {
        kind: 'ready',
        filters: {
          start: c.start_date,
          end: c.end_date_exclusive,
          currency: c.currency,
        },
      };
  } else if (
    typeof data.message === 'string' &&
    data.message.trim() &&
    Object.keys(data).length === 3
  ) {
    if (
      data.status === 'clarification_required' &&
      Array.isArray(data.fields) &&
      data.fields.length &&
      data.fields.every((x) =>
        ['metric', 'period', 'currency', 'group_by'].includes(x),
      )
    )
      return { kind: data.status, message: data.message };
    if (
      data.status === 'unsupported' &&
      [
        'metric_unavailable',
        'period_unavailable',
        'currency_unavailable',
        'grouping_unavailable',
        'constraint_unavailable',
      ].includes(data.reason)
    )
      return { kind: data.status, message: data.message };
  }
  throw new Error('Invalid proposal');
}
