import { Component } from '@angular/core';
import { WorkspacePage } from './features/workspace/presentation/workspace-page';

@Component({
  selector: 'app-root',
  imports: [WorkspacePage],
  template: '<app-workspace-page />',
})
export class App {}
