import { expect, test } from '@playwright/test';

test.describe('SKIMRE Official Website', () => {
  test('homepage renders hero, comparison slider, and toggles theme', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'SKIMRE', level: 1 })).toBeVisible();
    const beforeTheme = await page.locator('html').getAttribute('data-theme');
    await page.locator('#theme-toggle').click();
    const afterTheme = await page.locator('html').getAttribute('data-theme');
    expect(afterTheme).not.toBe(beforeTheme);

    const slider = page.getByRole('slider');
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    await expect(slider).toHaveAttribute('aria-valuenow', '52');
  });

  test('language switching navigates to Norwegian Bokmål', async ({ page, isMobile }) => {
    await page.goto('/');
    if (isMobile) {
      await page.locator('#mobile-menu-toggle').click();
      await page.locator('#mobile-nav a', { hasText: 'Norsk' }).click();
    } else {
      await page.locator('[data-lang-switch]').click();
    }
    await expect(page).toHaveURL(/\/no\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
    await expect(page.getByText('Et nytt perspektiv på fotografi.')).toBeVisible();
  });

  test('download center renders real GitHub release data', async ({ page }) => {
    await page.goto('/download/');
    await expect(page.getByRole('heading', { name: 'Download SKIMRE' })).toBeVisible();
    await expect(page.getByText('Latest Beta')).toBeVisible();
  });

  test('newsletter form validates and refuses fake success', async ({ page }) => {
    await page.goto('/newsletter/');
    await page.getByRole('button', { name: 'Subscribe' }).click();
    await expect(page.locator('#nl-feedback')).toContainText('valid first name');
    await page.locator('#nl-name').fill('Test');
    await page.locator('#nl-email').fill('test@example.invalid');
    await page.locator('#nl-consent').check();
    await page.getByRole('button', { name: 'Subscribe' }).click();
    await expect(page.locator('#nl-feedback')).toContainText('not configured yet');
  });

  test('beta form validates required consent without faking submission', async ({ page }) => {
    await page.goto('/beta/');
    await page.locator('#beta-name').fill('Test');
    await page.locator('#beta-email').fill('beta@example.invalid');
    await page.getByRole('button', { name: 'Submit beta registration' }).click();
    await expect(page.locator('#beta-feedback')).toContainText('consent');
    await page.locator('#beta-consent').check();
    await page.getByRole('button', { name: 'Submit beta registration' }).click();
    await expect(page.locator('#beta-feedback')).toContainText('not connected yet');
  });

  test('documentation and legal pages load cleanly', async ({ page }) => {
    await page.goto('/docs/getting-started/');
    await expect(page.getByRole('heading', { name: 'Getting Started' })).toBeVisible();
    await page.goto('/privacy/');
    await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible();
  });
});
