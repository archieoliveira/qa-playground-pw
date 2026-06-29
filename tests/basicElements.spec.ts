import { test, expect, defineConfig, type Page } from '@playwright/test';
import { BasicElementsPage } from '../pages/basicElementsPage';

test.describe.configure({ mode: 'serial' });

let page: Page;

test.beforeEach('Open URL', async ({ page }) => {
  await page.goto('https://playground-for-qa.vercel.app/playground');
});

test('Single click', async ({ page }) => {

  const basicElementsPage = new BasicElementsPage(page);
  await expect(basicElementsPage.oneClick).toBeVisible;
  
  for (let i: number = 0; i < 10; i++) {
    await expect(basicElementsPage.oneClick).toHaveText(`Clique aqui (${i})`);
    await basicElementsPage.oneClick.click();
    await expect(basicElementsPage.oneClick).toHaveText(`Clique aqui (${i + 1})`);
  };
});

test('Double click', async ({ page }) => {
  const basicElementsPage = new BasicElementsPage(page);
  await expect(basicElementsPage.doubleClick).toBeVisible;

  for (let i: number = 0; i < 10; i++) {
    await expect(basicElementsPage.doubleClick).toHaveText(`Duplo clique (${i})`);
    await basicElementsPage.doubleClick.dblclick();
    await expect(basicElementsPage.doubleClick).toHaveText(`Duplo clique (${i + 1})`);
  };
});