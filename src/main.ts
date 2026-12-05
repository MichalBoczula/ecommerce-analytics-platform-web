import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { App } from './app/app';
import { workspaceFeature } from './app/features/workspace/application/workspace.state';

bootstrapApplication(App, {
  providers: [
    provideStore({ [workspaceFeature.name]: workspaceFeature.reducer }),
  ],
}).catch((error: unknown) => console.error(error));
