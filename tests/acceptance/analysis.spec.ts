import { test, expect } from '@playwright/test';
test('TS-08 ranks brands on published S1 using the real API', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Run analysis' }).click();
  await expect(page.getByText('330.00 PLN', { exact: true })).toBeVisible();
  const chart = page.getByRole('figure', { name: 'Brand ranking' });
  const table = page.getByRole('table', { name: 'Brand totals' });
  for (const [i, [brand, value]] of [
    ['A', '200.00'],
    ['B', '130.00'],
  ].entries()) {
    await expect(chart.getByText(brand + ' · ' + value + ' PLN')).toBeVisible();
    const row = table.getByRole('row').nth(i + 1);
    await expect(row.getByRole('rowheader')).toHaveText(brand);
    await expect(row.getByRole('cell')).toHaveText(value);
  }
  await expect(page.getByText(/Snapshot S1 · Metric v1/)).toBeVisible();
  await expect(page.locator('time')).toBeVisible();
  await page.screenshot({
    path: test.info().outputPath('ranking.png'),
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByLabel('Currency').selectOption('EUR');
  await expect(page.getByText('330.00 PLN', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Run analysis' }).click();
  await expect(page.getByText('No matching order items.')).toBeVisible();
  await expect(page.getByText('0.00 EUR', { exact: true })).toBeVisible();
});
test('invalid period blocks submission', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Start date').fill('2026-12-01');
  await expect(
    page.getByRole('button', { name: 'Run analysis' }),
  ).toBeDisabled();
  await expect(page.getByRole('alert')).toContainText('end date');
});
for (const [status, message] of [
  [503, 'dataset unavailable'],
  [403, 'Access denied'],
] as const)
  test('retains filters on ' + status, async ({ page }) => {
    await page.route('**/api/v1/analyses', (route) =>
      route.fulfill({ status, json: {} }),
    );
    await page.goto('/');
    await page.getByLabel('Currency').selectOption('EUR');
    await page.getByRole('button', { name: 'Run analysis' }).click();
    await expect(page.getByRole('alert')).toContainText(message);
    await expect(page.getByLabel('Currency')).toHaveValue('EUR');
    await expect(page.getByRole('table')).toHaveCount(0);
  });
