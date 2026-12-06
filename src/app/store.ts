import { settlementApi } from './features/settlement/state/settlement';
import { questionApi } from './features/questions/state/questions';
import { configureStore } from '@reduxjs/toolkit';
import { workspaceReducer } from './features/workspace/state/workspace.slice';
import { analysisApi, filterSlice } from './features/analysis/state/analysis';
export function createAppStore() {
  return configureStore({
    devTools: false,
    reducer: {
      [settlementApi.reducerPath]: settlementApi.reducer,
      [questionApi.reducerPath]: questionApi.reducer,
      workspace: workspaceReducer,
      filters: filterSlice.reducer,
      [analysisApi.reducerPath]: analysisApi.reducer,
    },
    middleware: (get) =>
      get().concat(
        analysisApi.middleware,
        questionApi.middleware,
        settlementApi.middleware,
      ),
  });
}
type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
