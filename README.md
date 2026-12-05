# Commerce Analytics | Web

React 19, TypeScript and Vite power the analysis workspace for the [platform](https://github.com/MichalBoczula/ecommerce-analytics-platform). [Terraform](https://github.com/MichalBoczula/ecommerce-analytics-platform-terraform) owns infrastructure. EA-0 lets you switch between Query Builder and Ask AI using the mouse or keyboard. The examples illustrate the two modes. No dataset, service or model is connected.

## Run locally

Use Node 24 and npm 11.

```sh
npm ci
npm start
```

Open [the workspace](http://127.0.0.1:4200). Mode selection lives in memory and resets on reload.

## Feature structure

The workspace under src/app/features follows the [reporting portal](https://github.com/MichalBoczula/reporting-system-web) layout.

| Folder | Responsibility |
|---|---|
| domain/model | UI-facing analysis mode |
| state | Redux Toolkit slice, actions and selector |
| application | Typed React facade hook for reading state and selecting a mode |
| presentation | Material UI controls and a colocated CSS module |
| infrastructure | Reserved for API adapters and mappers when the contract is available |

## Verify

```sh
npm run format:check
npm test
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

The build includes strict TypeScript checks. Vitest covers store behavior. Playwright starts Vite on port 4200 and runs pointer and keyboard checks at desktop and mobile viewport sizes. Stop any running dev server first. To use an existing Chromium binary, set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to its absolute path. CI installs the matching browser.
