// spec: specs/plan.md
import { test, expect } from '@playwright/test';

test.describe('S3 — Simple Alert is accepted', () => {
  test('S3 — Simple Alert is accepted', async ({ page }) => {
    // 1. Sayfaya git.
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. "Alerts & Popups" bölümündeki "Simple Alert" butonuna tıkla.
    page.on('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Simple Alert' }).click();

    // 3. Açılan alert dialog'ını onayla; sayfada hata olmaz.
    await expect(page.getByRole('heading', { name: 'Alerts & Popups' })).toBeVisible();
  });
});
