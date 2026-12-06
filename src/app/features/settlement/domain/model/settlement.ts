import type { Filters } from '../../../analysis/domain/model/analysis';
export type { Filters, Failure } from '../../../analysis/domain/model/analysis';
export const warnings = {
  created_with_confirmation: 'Order still marked created after payment',
  paid_without_confirmation: 'Order marked paid without a confirmed payment',
  cancelled_with_confirmation:
    'Cancelled order with a confirmed payment, excluded from totals',
  invoice_without_confirmation: 'Completed invoice without a confirmed payment',
  amount_mismatch: 'Payment amount differs from item total',
};
export interface Result {
  filters: Filters;
  snapshot: string;
  revision: string;
  published: string;
  first: string;
  last: string;
  cohort: number;
  confirmed: number;
  amount: string;
  invoices: {
    completed: number;
    outstanding: number;
    missing: number;
    generating: number;
    failed: number;
  };
  warnings: { code: keyof typeof warnings; count: number }[];
}
