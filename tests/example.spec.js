// @ts-check
import { test, expect } from '@playwright/test';

test('works', async ({ page }) => {
  await page.goto('');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/test harness/i);

  await expect(page.getByRole('button', {name: /click me 1/i})).toBeEnabled()
  await expect(page.getByRole('button', {name: /click me 2/i})).toBeEnabled()
});
