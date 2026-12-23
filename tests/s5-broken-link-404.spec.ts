// spec: specs/plan.md
import { test, expect } from '@playwright/test';

test.describe('S5 — Broken link returns HTTP 404', () => {
  test('S5 — Broken link returns HTTP 404', async ({ page }) => {
    // 1. Sayfaya git.
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. "Errorcode 404" bağlantısına tıkla (-> http://www.deadlinkcity.com/error-page.asp?e=404).
    const responsePromise = page.waitForResponse((response) =>
      response.url().includes('/error-page.asp?e=404'),
    );
    await page.getByRole('link', { name: 'Errorcode 404' }).click();

    // 3. Yanıtın HTTP durum kodunu kontrol et (404 beklenir; dış siteye bağımlı).
    const response = await responsePromise;
    expect(response.status()).toBe(404);
  });
});
