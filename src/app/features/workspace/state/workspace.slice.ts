import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AnalysisMode } from '../domain/model/analysis-mode';
interface WorkspaceState {
  mode: AnalysisMode;
}
const initialState: WorkspaceState = { mode: 'builder' };
const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    modeSelected(state, action: PayloadAction<AnalysisMode>) {
      state.mode = action.payload;
    },
  },
  selectors: { selectMode: (state) => state.mode },
});
export const { modeSelected } = workspaceSlice.actions;
export const { selectMode } = workspaceSlice.selectors;
export const workspaceReducer = workspaceSlice.reducer;
