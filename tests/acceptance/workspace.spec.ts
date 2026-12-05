import { expect, test } from '@playwright/test';

test('switches analysis modes without a connected dataset', async ({
  page,
}) => {
  await page.goto('/');
  const builder = page.getByRole('button', { name: 'Query Builder' });
  const semantic = page.getByRole('button', { name: 'Ask AI' });
  await expect(builder).toHaveAttribute('aria-pressed', 'true');
  await expect(
    page.getByRole('heading', { name: 'Build a query' }),
  ).toBeVisible();
  await semantic.click();
  await expect(semantic).toHaveAttribute('aria-pressed', 'true');
  await expect(
    page.getByRole('heading', { name: 'Ask a business question' }),
  ).toBeVisible();
  await builder.click();
  await expect(
    page.getByRole('heading', { name: 'Build a query' }),
  ).toBeVisible();
  await expect(page.getByText(/No snapshot connected/)).toBeVisible();
});

test('supports keyboard selection and fits the viewport', async ({ page }) => {
  await page.goto('/');
  const builder = page.getByRole('button', { name: 'Query Builder' });
  const semantic = page.getByRole('button', { name: 'Ask AI' });
  await page.keyboard.press('Tab');
  await expect(builder).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(semantic).toBeFocused();
  await page.keyboard.press('Space');
  await expect(semantic).toHaveAttribute('aria-pressed', 'true');
  await expect(builder).toHaveAttribute('aria-pressed', 'false');
  await expect(
    page.getByText('Which brands led by order value in November?'),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
