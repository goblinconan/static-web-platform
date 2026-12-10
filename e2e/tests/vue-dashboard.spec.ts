import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function login(page: Page) {
  await page.goto('/login');
  await page.getByRole('button', { name: '登录', exact: true }).click();
  await expect(page).toHaveURL(/\/overview/);
}

test.describe('Vue 内部运营台', () => {
  test('未登录跳转登录页并可完成登录', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText('演示账号：admin / admin123')).toBeVisible();

    await page.getByRole('button', { name: '登录', exact: true }).click();
    await expect(page).toHaveURL(/\/overview/);
    await expect(page.getByText('今日订单')).toBeVisible();
  });

  test('订单筛选、创建与删除', async ({ page }) => {
    await login(page);
    await page.locator('.el-menu-item').filter({ hasText: '订单管理' }).click();
    await expect(page).toHaveURL(/\/orders/);

    const rows = page.locator('.el-table__body tbody tr');
    await expect(rows).toHaveCount(6);

    await page.fill('input[placeholder="搜索订单号或客户"]', '陈可');
    await expect(rows).toHaveCount(1);
    await page.fill('input[placeholder="搜索订单号或客户"]', '');

    await page.locator('.el-select').first().click();
    await page
      .locator('.el-select-dropdown:visible .el-select-dropdown__item')
      .filter({ hasText: '待发货' })
      .click();
    await expect(rows).toHaveCount(4);

    await page.getByRole('button', { name: '重置' }).click();
    await expect(rows).toHaveCount(6);

    await page.getByRole('button', { name: '新增订单' }).click();
    await page.getByRole('button', { name: '创建订单' }).click();
    await expect(page.getByText('请输入客户名称')).toBeVisible();

    await page.fill('input[placeholder="请输入客户名称"]', '测试客户');
    await page.getByRole('button', { name: '创建订单' }).click();
    await expect(page.getByText('测试客户')).toBeVisible();

    const newRow = page.locator('.el-table__row').filter({ hasText: '测试客户' });
    await newRow.getByRole('button', { name: '删除' }).click();
    await page
      .locator('.el-message-box')
      .getByRole('button', { name: '删除', exact: true })
      .click();
    await expect(page.getByText('测试客户')).toHaveCount(0);
  });

  test('主题切换后刷新仍保持', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: '切换到深色模式' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
