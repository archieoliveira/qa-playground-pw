import { test, expect, defineConfig, type Page } from '@playwright/test';
import { BasicElementsPage } from '../pages/basicElementsPage';

test.describe.configure({ mode: 'serial' });

let page: Page;

test.beforeEach('Open URL', async ({ page, browser }) => {
  page = await browser.newPage();
  await page.goto('/playground')
  await page.waitForLoadState('domcontentloaded')
});

test('Single click', async ({ page }) => {
  const basicElementsPage = new BasicElementsPage(page)
  await expect(basicElementsPage.oneClick).toBeVisible;
  await basicElementsPage.oneClick.click()
  await expect(basicElementsPage.oneClick).toHaveText(`Clique aqui (${basicElementsPage.clickCounter + 1})`)
});