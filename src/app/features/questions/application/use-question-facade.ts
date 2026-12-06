import { useEffect, useRef, useState } from 'react';
import type { Outcome, Problem, Question } from '../domain/model/question';
import { questionApi } from '../state/questions';
import type { Filters } from '../../analysis/domain/model/analysis';

type State =
  Outcome | { kind: 'idle' | 'loading' } | { kind: 'error'; problem: Problem };
export function useQuestionFacade() {
  const [input, setInput] = useState<Question>({
    locale: 'en-GB',
    question: '',
  });
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [send, { reset }] = questionApi.useInterpretMutation();
  const active = useRef<ReturnType<typeof send> | null>(null);
  const abort = () => {
    const last = active.current;
    active.current = null;
    last?.abort();
  };
  useEffect(() => abort, []);
  const discard = () => {
    abort();
    reset();
    setState({ kind: 'idle' });
  };
  const change = (patch: Partial<Question>) => {
    discard();
    setInput((current) => ({ ...current, ...patch }));
  };
  const interpret = async () => {
    if (active.current || !input.question.trim()) return;
    setState({ kind: 'loading' });
    const task = send({ ...input, question: input.question.trim() });
    active.current = task;
    const result = await task;
    if (active.current !== task) return;
    active.current = null;
    if (result.data) setState(result.data);
    else
      setState({
        kind: 'error',
        problem:
          typeof result.error === 'string' ? result.error : 'unavailable',
      });
    reset();
  };
  const edit = (patch: Partial<Filters>) =>
    setState((s) =>
      s.kind === 'ready' ? { ...s, filters: { ...s.filters, ...patch } } : s,
    );
  return { input, state, change, discard, interpret, edit };
}
