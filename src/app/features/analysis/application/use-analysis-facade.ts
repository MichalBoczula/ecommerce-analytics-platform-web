import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../store';
import { analysisApi, filterSlice } from '../state/analysis';
import type { Filters } from '../domain/model/analysis';
const messages = {
  denied: 'Access denied for this analysis.',
  invalid: 'Check your analysis filters.',
  unavailable: 'Published dataset unavailable. Try again later.',
  connection: 'Could not load the analysis. Check the API connection.',
};
export function useAnalysisFacade() {
  const filters = useSelector((s: RootState) => s.filters);
  const dispatch = useDispatch<AppDispatch>();
  const [submit, { data, isLoading, error }] = analysisApi.useRunMutation({
    fixedCacheKey: 'workspace-result',
  });
  const valid = Boolean(
    filters.start && filters.end && filters.start < filters.end,
  );
  return {
    filters,
    update: (change: Partial<Filters>) =>
      dispatch(filterSlice.actions.changed(change)),
    valid,
    runWith: (next: Filters) => {
      if (next.start && next.end && next.start < next.end && !isLoading) {
        dispatch(filterSlice.actions.changed(next));
        void submit(next);
      }
    },
    run: () => {
      if (valid && !isLoading) void submit(filters);
    },
    loading: isLoading,
    result: !isLoading && !error ? data : undefined,
    error: error
      ? typeof error === 'string'
        ? messages[error]
        : messages.connection
      : undefined,
  };
}
