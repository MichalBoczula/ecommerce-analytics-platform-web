import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { WorkspaceFacade } from '../application/workspace.facade';

@Component({
  selector: 'app-workspace-page',
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workspace-page.html',
  styleUrl: './workspace-page.scss',
})
export class WorkspacePage {
  protected readonly workspace = inject(WorkspaceFacade);
}
