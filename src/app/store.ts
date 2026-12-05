import { configureStore } from '@reduxjs/toolkit';
import { workspaceReducer } from './features/workspace/state/workspace.slice';
export function createAppStore() {
  return configureStore({ reducer: { workspace: workspaceReducer } });
}
type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
