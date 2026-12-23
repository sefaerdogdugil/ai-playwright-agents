// spec: specs/plan.md
import { test, expect } from '@playwright/test';

test.describe('S2 — Static web table row count and content are verified', () => {
  test('S2 — Static web table row count and content are verified', async ({ page }) => {
    // 1. Sayfaya git.
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. "Static Web Table" bölümüne git (tablo sayfada yer alır).
    const staticTable = page.locator('table').filter({
      has: page.getByRole('columnheader', { name: 'BookName' }),
    });

    // 3. Tablodaki veri satırlarını say (6 veri satırı beklenir).
    const dataRows = staticTable.locator('tr').filter({ has: page.getByRole('cell') });
    await expect(dataRows).toHaveCount(6);

    // 4. BookName / Author / Subject / Price sütunlarını oku ve ilk satırı doğrula.
    const firstRow = dataRows.first();
    const cells = await firstRow.getByRole('cell').allTextContents();
    expect(cells).toEqual(['Learn Selenium', 'Amit', 'Selenium', '300']);
  });
});
