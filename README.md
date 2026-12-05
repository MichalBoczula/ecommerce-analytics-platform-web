# Commerce Analytics | Web

Angular 21 workspace for the [analytics platform](https://github.com/MichalBoczula/ecommerce-analytics-platform). Infrastructure lives in the [Terraform repository](https://github.com/MichalBoczula/ecommerce-analytics-platform-terraform). EA-0 provides a standalone preview with Query Builder and Ask AI mode selection. No model, API or dataset is connected.

## Run locally

Use Node 24 and npm 11.

```sh
npm ci
npm start
```

Open [the workspace](http://localhost:4200). Under src/app/features/workspace, domain owns the mode type. Application owns the NgRx reducer, selector and facade. Presentation uses Material buttons and reads state through the facade. Infrastructure is reserved for the generated API client.

## Verify

```sh
npm run format:check
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Playwright starts the development server and verifies switching in both directions. The CI workflow runs these checks on pull requests and pushes to main.
