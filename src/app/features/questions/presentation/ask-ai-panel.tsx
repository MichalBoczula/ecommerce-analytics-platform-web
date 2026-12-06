import { useEffect, useRef } from 'react';
import Button from '@mui/material/Button';
import { useQuestionFacade } from '../application/use-question-facade';
import { useAnalysisFacade } from '../../analysis/application/use-analysis-facade';
import { AnalysisForm } from '../../analysis/presentation/analysis-form';
import { ResultView } from '../../analysis/presentation/result-view';
import styles from './ask-ai.module.css';

const examples = {
  'en-GB': 'Compare ordered item value by brand for November 2026 in PLN.',
  'pl-PL':
    'Porównaj wartość zamówionych pozycji według marki za listopad 2026 w PLN.',
};
const problems = {
  unavailable: 'Interpretation unavailable. Try again or use Query Builder.',
  malformed: 'Invalid proposal. Please try again.',
  denied: 'Access denied for interpretation.',
  invalid: 'Check the question and language.',
};
export function AskAiPanel() {
  const { input, state, change, discard, interpret, edit } =
    useQuestionFacade();
  const analysis = useAnalysisFacade();
  const text = useRef<HTMLTextAreaElement>(null);
  const review = useRef<HTMLHeadingElement>(null);
  const ready = state.kind === 'ready';
  useEffect(() => {
    if (ready) review.current?.focus();
  }, [ready]);
  const cancel = () => {
    discard();
    text.current?.focus();
  };
  return (
    <>
      <form
        className={styles.question}
        onSubmit={(e) => {
          e.preventDefault();
          void interpret();
        }}
      >
        <label>
          Question language
          <select
            value={input.locale}
            onChange={(e) =>
              change({ locale: e.target.value === 'pl-PL' ? 'pl-PL' : 'en-GB' })
            }
          >
            <option value="en-GB">English</option>
            <option value="pl-PL">Polski</option>
          </select>
        </label>
        <label htmlFor="business-question">Business question</label>
        <textarea
          id="business-question"
          rows={3}
          ref={text}
          lang={input.locale}
          maxLength={1000}
          value={input.question}
          onChange={(e) => change({ question: e.target.value })}
          aria-describedby="example"
        />
        <p id="example">
          Example · <span lang={input.locale}>{examples[input.locale]}</span>
        </p>
        <div>
          <Button
            type="submit"
            variant="contained"
            disabled={
              !input.question.trim() ||
              state.kind === 'loading' ||
              analysis.loading
            }
          >
            Interpret question
          </Button>
          {state.kind === 'loading' && (
            <Button type="button" onClick={cancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
      {state.kind === 'loading' && <p role="status">Interpreting question…</p>}
      {state.kind === 'error' && <p role="alert">{problems[state.problem]}</p>}
      {(state.kind === 'clarification_required' ||
        state.kind === 'unsupported') && (
        <div className={styles.notice} role="status">
          <strong>
            {state.kind === 'clarification_required'
              ? 'More detail needed'
              : 'Unsupported analysis'}
          </strong>
          <p lang={input.locale}>{state.message}</p>
        </div>
      )}
      {state.kind === 'ready' && (
        <div className={styles.review}>
          <h3 tabIndex={-1} ref={review}>
            Review proposal
          </h3>
          <strong>Ordered item value · By brand · v1</strong>
          <p>
            Quantity × historical unit price for created and paid orders. Check
            the filters before running.
          </p>
          <AnalysisForm
            filters={state.filters}
            update={edit}
            loading={analysis.loading}
            run={() => analysis.runWith(state.filters)}
          />
          <Button type="button" disabled={analysis.loading} onClick={cancel}>
            Discard proposal
          </Button>
        </div>
      )}
      {analysis.loading && <p role="status">Loading analysis…</p>}
      {analysis.error && <p role="alert">{analysis.error}</p>}
      {analysis.result && (
        <>
          <p>Last applied analysis</p>
          <ResultView result={analysis.result} />
        </>
      )}
    </>
  );
}
