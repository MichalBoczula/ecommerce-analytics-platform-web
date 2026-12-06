# Commerce Analytics | Web

React 19, TypeScript, Vite, Redux Toolkit and Material UI. The manual builder compares historical order value by brand. It shows a ranked bar chart, table, total, applied period and snapshot metadata. Ask AI remains a preview.

## Local demo

Check out the [platform F-02 revision](https://github.com/MichalBoczula/ecommerce-analytics-platform/tree/f187fac241ff64ba61d74b490cd796936120fdef) in a sibling directory named ecommerce-analytics-platform. Install uv 0.13.9, Java 21 and Node 24. From the platform checkout run `uv run --locked --group pipeline python -m scripts.demo`. It publishes synthetic S1, stops Spark, then serves FastAPI on loopback port 8000 with a fixed synthetic analyst. In this repository run `npm ci` and `npm start`. Open [the workspace](http://127.0.0.1:4200), keep the November PLN defaults and select **Run analysis**. Expect A 200.00, B 130.00 and total 330.00 PLN. EUR returns a valid empty result. Browser sign-in and live Azure data are future work.

## Feature structure

Under src/app/features/analysis, domain owns the filter and result models and repository port. Infrastructure maps the generated OpenAPI types, checks response fields and sends same-origin requests. Redux stores the draft. RTK Query owns the submitted result. Presentation consumes useAnalysisFacade and shares one response between the chart and table. Changing draft filters leaves the applied period and currency visible. Monetary labels use exact decimal strings. Only relative bar lengths are converted to numbers.

## Verification

```sh
npm run generate:api
npm run format:check
npm test
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Stop both development servers before running Playwright. The test runner starts both checkouts. Set ANALYTICS_PLATFORM_DIR to the absolute platform directory if it lives elsewhere. CI pins the platform commit, compares the OpenAPI file and checks type generation. TS-08 and the empty state use the real synthetic API. Denied and unavailable UI tests simulate HTTP responses. The CI artifact contains desktop and mobile screenshots. [Tracking](https://majk-in-clouds.atlassian.net/browse/KAN-47).
