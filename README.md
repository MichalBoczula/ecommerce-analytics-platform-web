# Commerce Analytics | Web

React 19, TypeScript, Vite, Redux Toolkit and Material UI. The manual builder compares historical order value by brand. It shows a ranked bar chart, table, total, applied period and snapshot metadata. Ask AI accepts PL/EN questions and prepares editable filters for the same analysis.

## Local demo

Check out the [platform F-03 revision](https://github.com/MichalBoczula/ecommerce-analytics-platform/tree/26b92a2f79599b81d5349eac3f96ba9687af18ad) in a sibling directory named ecommerce-analytics-platform. Install uv 0.13.9, Java 21 and Node 24. From the platform checkout run `uv run --locked --group pipeline python -m scripts.demo`. It publishes synthetic S1, stops Spark, then serves FastAPI on loopback port 8000 with a fixed synthetic analyst. In this repository run `npm ci` and `npm start`. Open [the workspace](http://127.0.0.1:4200), keep the November PLN defaults and select **Run analysis**. Expect A 200.00, B 130.00 and total 330.00 PLN. EUR returns a valid empty result. Browser sign-in and live Azure data are future work.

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

## Review a question

Select Ask AI, choose Polski and enter “Porównaj wartość zamówionych pozycji według marki za listopad 2026 w PLN”. Select Interpret question, inspect the definition and dates, then select Run analysis. The bundled demo uses a deterministic interpreter. Omit the currency to see clarification, or ask for profit to see the unsupported outcome. The selected language controls examples and interpretation messages. Portal navigation remains English.

The questions feature uses a repository, generated API types, an RTK Query mutation and a React facade. Question text and unconfirmed edits live in the panel for the current session. Switching modes drops the pending proposal. Confirmation transfers filters to the shared Redux draft and calls the existing analysis mutation. Discard leaves the manual draft intact. CI checks both paths against the same platform commit and publishes proposal screenshots. [F-03 delivery](https://majk-in-clouds.atlassian.net/browse/KAN-50). Live model evaluation and browser sign-in are separate Azure work.

## Payments & invoices

Start the paired platform demo and choose Payments & invoices. Run November 2026 in PLN. Snapshot C2 contains six eligible orders with five confirmed payments totaling 400.00 PLN. Two invoices are completed. The three outstanding invoices have one missing, one generating and one failed document. Change to EUR and rerun for 12.34 EUR. Dates select orders by creation time in Warsaw. The observation window and publication instant are simulated UTC times for the fixture.

The report reuses the date and currency form, with its own draft, generated contract, repository, RTK Query mutation and facade. Editing cancels an in-flight request. Prior results retain their original filters and are labeled until a new result arrives. Leaving this panel clears its draft. CI pairs both repositories and uploads desktop and mobile screenshots. The [platform PR](https://github.com/MichalBoczula/ecommerce-analytics-platform/pull/9) supplies the API. Azure sign-in and live data remain future work.
