import {
  createAction,
  createFeature,
  createReducer,
  on,
  props,
} from '@ngrx/store';
import type { AnalysisMode } from '../domain/analysis-mode';

export const chooseMode = createAction(
  '[Workspace] Choose mode',
  props<{ mode: AnalysisMode }>(),
);
const initialState: { mode: AnalysisMode } = { mode: 'builder' };
export const workspaceFeature = createFeature({
  name: 'workspace',
  reducer: createReducer(
    initialState,
    on(chooseMode, (state, { mode }) => ({ ...state, mode })),
  ),
});
