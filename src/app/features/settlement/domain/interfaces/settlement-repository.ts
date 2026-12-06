import type { Filters, Result, Failure } from '../model/settlement';
export interface SettlementRepository {
  run(
    filters: Filters,
    signal: AbortSignal,
  ): Promise<{ data: Result } | { error: Failure }>;
}
