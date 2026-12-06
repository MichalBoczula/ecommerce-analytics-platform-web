import type { Filters, Result, Failure } from '../model/analysis';
export interface AnalysisRepository {
  run(
    filters: Filters,
    signal: AbortSignal,
  ): Promise<{ data: Result } | { error: Failure }>;
}
