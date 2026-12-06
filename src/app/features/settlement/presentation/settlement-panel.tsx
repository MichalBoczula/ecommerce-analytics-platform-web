import { AnalysisForm } from '../../analysis/presentation/analysis-form';
import { useSettlementFacade } from '../application/use-settlement-facade';
import { SettlementSummary } from './settlement-summary';
export function SettlementPanel() {
  const { result, error, prior, ...form } = useSettlementFacade();
  return (
    <>
      <AnalysisForm {...form} />
      {form.loading && <p role="status">Loading settlement report…</p>}
      {error && <p role="alert">{error}</p>}
      {result && <SettlementSummary result={result} prior={prior} />}
    </>
  );
}
