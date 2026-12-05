import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../../store';
import type { AnalysisMode } from '../domain/model/analysis-mode';
import { selectMode, modeSelected } from '../state/workspace.slice';
const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();
export function useWorkspaceFacade() {
  const mode = useAppSelector(selectMode);
  const dispatch = useAppDispatch();
  return {
    mode,
    choose: (value: AnalysisMode) => dispatch(modeSelected(value)),
  };
}
