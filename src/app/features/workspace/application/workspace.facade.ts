import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import type { AnalysisMode } from '../domain/analysis-mode';
import { chooseMode, workspaceFeature } from './workspace.state';

@Injectable({ providedIn: 'root' })
export class WorkspaceFacade {
  private readonly store = inject(Store);
  readonly mode = this.store.selectSignal(workspaceFeature.selectMode);
  choose(mode: AnalysisMode): void {
    this.store.dispatch(chooseMode({ mode }));
  }
}
