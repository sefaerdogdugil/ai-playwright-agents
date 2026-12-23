// spec: specs/plan.md
import { test, expect } from '@playwright/test';

test.describe('S4 — Drag and drop is performed', () => {
  test('S4 — Drag and drop is performed', async ({ page }) => {
    // 1. Sayfaya git.
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. "Drag and Drop" bölümüne git (bölüm sayfada yer alır).
    // 3. "Drag me to my target" elementini "Drop here" elementine sürükle ve bırak.
    await page.getByText('Drag me to my target').dragTo(page.getByText('Drop here'));

    // Drop sonrası hedefteki DOM güncellenmesi için kısa bekleme (sabit bekleme burada uygundur).
    await page.waitForTimeout(500);

    // 4. Hedef elementteki gerçek görünen metni doğrula ("Dropped!").
    await expect(page.getByText('Dropped!')).toBeVisible();
  });
});
