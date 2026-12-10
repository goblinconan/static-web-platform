import { expect, test } from '@playwright/test';

test.describe('平台文档站', () => {
  test('首页、指南导航与本地搜索', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('多框架静态网站平台').first()).toBeVisible();

    await page.getByRole('link', { name: '快速开始' }).first().click();
    await expect(page).toHaveURL(/\/guide\/getting-started\.html/);
    await expect(page.getByRole('heading', { level: 1, name: '快速开始' })).toBeVisible();

    await page.getByText('搜索文档').first().click();
    await page.locator('.VPLocalSearchBox input').first().fill('部署');
    await expect(page.locator('.VPLocalSearchBox')).toContainText('构建与部署');
  });

  test('支持深色模式切换', async ({ page }) => {
    await page.goto('/guide/design-tokens.html');
    await expect(page.getByText('--sw-bg-page').first()).toBeVisible();

    await page.locator('.VPSwitchAppearance').first().click();
    await expect(page.locator('html')).toHaveClass(/dark/);
  });
});
