import { test, expect, type Page } from '@playwright/test';
import dto from '../fixtures/settlement.json' with { type: 'json' };
const url = '**/api/v1/order-cohort-settlements';
const submit = (p: Page) => p.getByRole('button', { name: 'Run analysis' });
const currency = (p: Page) => p.getByLabel('Currency');
const amount = (p: Page) => p.getByText('400.00 PLN', { exact: true });
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  const tab = page.getByRole('button', { name: 'Payments & invoices' });
  await tab.focus();
  await page.keyboard.press('Space');
});
test('keyboard report against published C2 and stopped Spark', async ({
  page,
}, info) => {
  await submit(page).focus();
  await page.keyboard.press('Enter');
  await expect(amount(page)).toBeVisible();
  for (const text of [
    '5 of 6 orders confirmed',
    '2 completed · 3 outstanding',
    'Snapshot C2',
    'Orders placed from 2026-11-01 to 2026-12-01 (exclusive) · PLN',
    '2026-12-03 08:55:00 UTC',
    '2026-12-03 08:58:00 UTC',
    '2026-12-03 09:00:00 UTC',
  ])
    await expect(page.getByText(text, { exact: true })).toBeVisible();
  for (const label of ['Missing', 'Generating', 'Failed'])
    await expect(
      page
        .getByText(label, { exact: true })
        .locator('xpath=following-sibling::dd'),
    ).toHaveText('1');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: info.outputPath('settlement.png'),
    fullPage: true,
  });
  await currency(page).selectOption('EUR');
  await submit(page).click();
  await expect(page.getByText('12.34 EUR', { exact: true })).toBeVisible();
});
test('warnings, prior result, outage and retry preserve the draft', async ({
  page,
}) => {
  await page.route(
    url,
    (r) =>
      r.fulfill({
        json: {
          ...dto,
          warnings: [{ code: 'amount_mismatch', order_count: 1 }],
        },
      }),
    { times: 1 },
  );
  await submit(page).click();
  await expect(
    page.getByText('Payment amount differs from item total (1)'),
  ).toBeVisible();
  await currency(page).selectOption('EUR');
  await page.route(url, (r) => r.fulfill({ status: 503 }), { times: 1 });
  await submit(page).click();
  await expect(page.getByRole('alert')).toContainText('unavailable');
  await expect(
    page.getByRole('heading', { name: 'Previous report' }),
  ).toBeVisible();
  await expect(amount(page)).toBeVisible();
  await expect(currency(page)).toHaveValue('EUR');
  await submit(page).click();
  await expect(page.getByText('12.34 EUR', { exact: true })).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.route(url, (r) => r.fulfill({ status: 403 }), { times: 1 });
  await submit(page).click();
  await expect(page.getByRole('alert')).toContainText('denied');
  await expect(page.getByRole('article')).toHaveCount(0);
});
test('editing cancels pending PLN and only the new EUR result is applied', async ({
  page,
}) => {
  let release!: () => void;
  let arrived!: () => void;
  const hold = new Promise<void>((resolve) => (release = resolve));
  const started = new Promise<void>((resolve) => (arrived = resolve));
  await page.route(
    url,
    async (route) => {
      arrived();
      await hold;
      await route.fulfill({ json: dto });
    },
    { times: 1 },
  );
  try {
    await submit(page).click();
    await started;
    await expect(submit(page)).toBeDisabled();
    const aborted = page.waitForEvent('requestfailed', {
      predicate: (r) => r.url().endsWith('order-cohort-settlements'),
    });
    await currency(page).selectOption('EUR');
    await aborted;
    await submit(page).click();
    await expect(page.getByText('12.34 EUR', { exact: true })).toBeVisible();
  } finally {
    release();
  }
  await expect(amount(page)).toHaveCount(0);
});
test('distinguishes empty from unpaid and blocks an invalid period', async ({
  page,
}) => {
  const start = page.getByLabel('Start date'),
    end = page.getByLabel('End date (exclusive)');
  await start.fill('2026-12-01');
  await expect(submit(page)).toBeDisabled();
  await start.fill('2026-11-18');
  await end.fill('2026-11-19');
  await submit(page).click();
  await expect(
    page.getByText('No payments confirmed for these orders.'),
  ).toBeVisible();
  await start.fill('2026-11-02');
  await end.fill('2026-11-03');
  await submit(page).click();
  await expect(
    page.getByText('No eligible orders in this period.'),
  ).toBeVisible();
});
