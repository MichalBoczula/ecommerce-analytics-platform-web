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
