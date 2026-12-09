import { test, expect } from '@playwright/test';

test('Agave production availability calendar supports read-only navigation @production', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/availability', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('body')).toContainText(/Agave|Private Event Calendar/i);
  const scheduler = page.locator('.e-schedule');
  await expect(scheduler).toBeVisible();
  await expect(page.getByLabel('Venue space')).toBeVisible();
  await page.getByLabel('Venue space').selectOption({ index: 1 });
  await scheduler.getByRole('button', { name: 'Next' }).click();
  await scheduler.getByRole('button', { name: 'Previous' }).click();
  await scheduler.getByRole('button', { name: 'Agenda' }).click();
  await expect(scheduler.locator('.e-table-wrap.e-agenda-view')).toBeVisible();
  await expect(page.getByText(/trial version|license key/i)).toHaveCount(0);
  expect(errors).toEqual([]);
});

