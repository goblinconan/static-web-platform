import { expect, test } from '@playwright/test';

test.describe('React 运营管理台', () => {
  test('工作台加载与用户搜索', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByText('本月营收')).toBeVisible();

    await page.click('a[href="/users"]');
    await expect(page).toHaveURL(/\/users/);

    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(8);

    await page.fill('input[aria-label="搜索用户"]', '陈');
    await expect(rows).toHaveCount(1);
  });
});
