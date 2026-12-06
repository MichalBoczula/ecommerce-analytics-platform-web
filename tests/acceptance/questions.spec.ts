import { test, expect, type Page } from '@playwright/test';
const prompt = 'Compare ordered item value by brand for November 2026 in PLN.';
const pl =
  'Porównaj wartość zamówionych pozycji według marki za listopad 2026 w PLN.';
const ask = (p: Page) => p.getByRole('button', { name: 'Ask AI' });
const input = (p: Page) => p.getByLabel('Business question', { exact: true });
const interpret = (p: Page) =>
  p.getByRole('button', { name: 'Interpret question' });
const review = (p: Page) => p.getByRole('heading', { name: 'Review proposal' });
const run = (p: Page) => p.getByRole('button', { name: 'Run analysis' });
const discard = (p: Page) =>
  p.getByRole('button', { name: 'Discard proposal' });
const manual = (p: Page) => p.getByRole('button', { name: 'Query Builder' });
const path = '**/api/v1/analysis-proposals';
async function open(p: Page, q = prompt) {
  await p.goto('/');
  await ask(p).click();
  await input(p).fill(q);
}
function count(p: Page) {
  const calls = { proposals: 0, runs: 0 };
  p.on('request', (r) => {
    if (r.url().endsWith('/analyses')) calls.runs++;
    if (r.url().endsWith('/analysis-proposals')) calls.proposals++;
  });
  return calls;
}
async function execute(p: Page) {
  const pending = p.waitForResponse((r) => r.url().endsWith('/analyses'));
  await run(p).click();
  const r = await pending;
  expect(r.status()).toBe(200);
  return r.json();
}

test('TS-05 manual and Polish proposal produce identical results on S1', async ({
  page,
}) => {
  const calls = count(page);
  await page.goto('/');
  const result = await execute(page);
  await ask(page).click();
  await page.getByLabel('Question language').selectOption('pl-PL');
  await input(page).fill(pl);
  await interpret(page).click();
  await expect(review(page)).toBeFocused();
  expect(calls).toEqual({ proposals: 1, runs: 1 });
  await expect(page.getByLabel('Start date')).toHaveValue('2026-11-01');
  await page.screenshot({
    path: test.info().outputPath('proposal.png'),
    fullPage: true,
  });
  expect(await execute(page)).toEqual(result);
  expect(result).toMatchObject({
    snapshot_id: 'S1',
    metric_revision: 'v1',
    total: '330.00',
    rows: [
      { brand: 'A', value: '200.00' },
      { brand: 'B', value: '130.00' },
    ],
  });
  await expect(page.getByRole('table')).toBeVisible();
  expect(calls).toEqual({ proposals: 1, runs: 2 });
});
test('TS-03 clarify in Polish, resubmit and reject unsupported profit', async ({
  page,
}) => {
  const calls = count(page);
  await open(page, pl.replace(' w PLN', ''));
  await page.getByLabel('Question language').selectOption('pl-PL');
  await interpret(page).click();
  await expect(
    page.getByText('W jakiej walucie pokazać wynik, PLN czy EUR?'),
  ).toBeVisible();
  await expect(run(page)).toHaveCount(0);
  await input(page).fill(pl);
  await interpret(page).click();
  await expect(review(page)).toBeVisible();
  await input(page).fill('Pokaż zysk według marki za listopad 2026 w PLN');
  await expect(review(page)).toHaveCount(0);
  await interpret(page).click();
  await expect(page.getByText('Unsupported analysis')).toBeVisible();
  expect(calls.runs).toBe(0);
});
test('TS-06 edit the proposed currency without reinterpreting', async ({
  page,
}) => {
  const calls = count(page);
  await open(page);
  await interpret(page).click();
  await page.getByLabel('Currency').selectOption('EUR');
  await execute(page);
  await expect(page.getByText('0.00 EUR', { exact: true })).toBeVisible();
  await manual(page).click();
  await expect(page.getByLabel('Currency')).toHaveValue('EUR');
  expect(calls).toEqual({ proposals: 1, runs: 1 });
});
test('TS-11 review, discard and confirm by keyboard', async ({ page }) => {
  const calls = count(page);
  await open(page);
  await input(page).press('Tab');
  await expect(interpret(page)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(review(page)).toBeFocused();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await discard(page).press('Space');
  await expect(input(page)).toBeFocused();
  await expect(run(page)).toHaveCount(0);
  expect(calls.runs).toBe(0);
  await interpret(page).press('Enter');
  await expect(review(page)).toBeFocused();
  await run(page).press('Enter');
  await expect(page.getByText('330.00 PLN', { exact: true })).toBeVisible();
  expect(calls.runs).toBe(1);
});
for (const [status, text] of [
  [503, 'Interpretation unavailable'],
  [502, 'Invalid proposal'],
  [403, 'Access denied'],
] as const)
  test(
    'TS-09 keeps the question and last result on ' + status,
    async ({ page }) => {
      await page.route(path, (route) => route.fulfill({ status, json: {} }));
      await page.goto('/');
      await execute(page);
      await ask(page).click();
      await input(page).fill(prompt);
      await interpret(page).click();
      await expect(page.getByRole('alert')).toContainText(text);
      await expect(input(page)).toHaveValue(prompt);
      await expect(page.getByText('330.00 PLN', { exact: true })).toBeVisible();
      await manual(page).click();
      await execute(page);
    },
  );
for (const action of ['edit', 'switch', 'cancel'])
  test('TS-10 ignores late response after ' + action, async ({ page }) => {
    let release!: () => void, started!: () => void, done!: () => void;
    const gate = new Promise<void>((r) => (release = r)),
      seen = new Promise<void>((r) => (started = r)),
      finished = new Promise<void>((r) => (done = r));
    await page.route(
      path,
      async (route) => {
        const response = await route.fetch();
        started();
        await gate;
        try {
          await route.fulfill({ response });
        } finally {
          done();
        }
      },
      { times: 1 },
    );
    await open(page);
    await interpret(page).click();
    await seen;
    await expect(interpret(page)).toBeDisabled();
    if (action === 'switch') {
      await manual(page).click();
      await ask(page).click();
    }
    if (action === 'cancel')
      await page.getByRole('button', { name: 'Cancel' }).click();
    await input(page).fill(prompt.replace('PLN', 'EUR'));
    await interpret(page).click();
    await expect(review(page)).toBeVisible();
    release();
    await finished;
    await expect(page.getByLabel('Currency')).toHaveValue('EUR');
  });
