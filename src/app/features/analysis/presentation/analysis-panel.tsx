import { AnalysisForm } from './analysis-form';
import { useAnalysisFacade } from '../application/use-analysis-facade';
import { ResultView } from './result-view';

export function AnalysisPanel() {
  const { filters, update, run, result, loading, error } = useAnalysisFacade();
  return (
    <>
      <AnalysisForm {...{ filters, update, loading, run }} />
      {loading && <p role="status">Loading analysis…</p>}
      {error && <p role="alert">{error}</p>}
      {result && <ResultView result={result} />}
    </>
  );
}
