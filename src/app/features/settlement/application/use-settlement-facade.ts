import { useEffect, useRef, useState } from 'react';
import { defaultFilters } from '../../analysis/domain/model/analysis';
import type { Filters, Result, Failure } from '../domain/model/settlement';
import { settlementApi } from '../state/settlement';
const messages: Record<Failure, string> = {
  denied: 'Access denied for this report.',
  invalid: 'Check your report filters.',
  unavailable: 'Published dataset unavailable. Try again later.',
  connection: 'Could not load a valid report. Try again.',
};
export function useSettlementFacade() {
  const [filters, setFilters] = useState(defaultFilters);
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState<string>();
  const [prior, setPrior] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submit] = settlementApi.useRunMutation();
  const active = useRef<ReturnType<typeof submit> | undefined>(undefined);
  function cancel() {
    const current = active.current;
    active.current = undefined;
    current?.abort();
  }
  useEffect(() => cancel, []);
  function update(p: Partial<Filters>) {
    cancel();
    setLoading(false);
    setError(undefined);
    setPrior(true);
    setFilters((old) => ({ ...old, ...p }));
  }
  async function run() {
    if (
      active.current ||
      !filters.start ||
      !filters.end ||
      filters.start >= filters.end
    )
      return;
    const task = submit(filters);
    active.current = task;
    setLoading(true);
    setPrior(true);
    setError(undefined);
    const response = await task;
    if (active.current !== task) return;
    active.current = undefined;
    setLoading(false);
    if (response.data) {
      setResult(response.data);
      setPrior(false);
    } else {
      if (response.error === 'denied') setResult(undefined);
      setError(
        typeof response.error === 'string'
          ? messages[response.error]
          : messages.connection,
      );
    }
  }
  return { filters, update, result, error, prior, loading, run };
}
