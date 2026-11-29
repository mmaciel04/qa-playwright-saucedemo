import { test, expect } from '@playwright/test';

test('página de login do saucedemo carrega', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle('Swag Labs');
});
