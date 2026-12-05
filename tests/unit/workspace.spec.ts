import { it, expect } from 'vitest';
import { createAppStore } from '../../src/app/store';
import {
  modeSelected,
  selectMode,
} from '../../src/app/features/workspace/state/workspace.slice';
it('starts a new workspace in builder mode', () => {
  expect(selectMode(createAppStore().getState())).toBe('builder');
});
it('keeps the selected mode in the active store', () => {
  const store = createAppStore();
  store.dispatch(modeSelected('semantic'));
  expect(selectMode(store.getState())).toBe('semantic');
  expect(selectMode(createAppStore().getState())).toBe('builder');
  store.dispatch(modeSelected('builder'));
  expect(selectMode(store.getState())).toBe('builder');
});
