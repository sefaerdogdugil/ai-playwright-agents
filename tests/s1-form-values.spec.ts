// spec: specs/plan.md
import { test, expect } from '@playwright/test';

test.describe('S1 — Form values are verified', () => {
  test('S1 — Form values are verified', async ({ page }) => {
    // 1. Sayfaya git.
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. Name, Email, Phone, Address alanlarına değer gir.
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('John Doe');
    await page.getByRole('textbox', { name: 'Enter EMail' }).fill('john.doe@example.com');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('+123456789');
    await page.getByRole('textbox', { name: 'Address:' }).fill('123 Main Street, City');

    // 3. Gender (Male) seç.
    await page.getByRole('radio', { name: 'Male', exact: true }).click();

    // 4. Days (Sunday, Monday) seç.
    await page.getByRole('checkbox', { name: 'Sunday' }).click();
    await page.getByRole('checkbox', { name: 'Monday' }).click();

    // 5. Country (India) seç.
    await page.getByLabel('Country:').selectOption('India');

    // 6. Girilen/seçilen değerler doğrulanır (Submit butonu S1'de yok, yalnızca tarih aralığı bölümünde).
    await expect(page.getByRole('textbox', { name: 'Enter Name' })).toHaveValue('John Doe');
    await expect(page.getByRole('textbox', { name: 'Enter EMail' })).toHaveValue('john.doe@example.com');
    await expect(page.getByRole('textbox', { name: 'Enter Phone' })).toHaveValue('+123456789');
    await expect(page.getByRole('textbox', { name: 'Address:' })).toHaveValue('123 Main Street, City');
    await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Sunday' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Monday' })).toBeChecked();
    await expect(page.getByLabel('Country:')).toHaveValue('india');
  });
});
