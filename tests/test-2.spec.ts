import { test, expect } from '@playwright/test';

test('Verify top header menu visibility', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'CLI', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Node.js' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'GitHub repository' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Discord server' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Switch between dark and light' })).toBeVisible();
});

test('Verify top header menu labels text', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toHaveText('Playwright');
  await expect(page.getByRole('link', { name: 'Docs' })).toHaveText('Docs');
  await expect(page.getByRole('link', { name: 'MCP', exact: true })).toHaveText('MCP');
  await expect(page.getByRole('link', { name: 'CLI', exact: true })).toHaveText('CLI');
});

test('Verify top header menu hrefs', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Docs', exact: true })).toHaveAttribute( 'href' , '/docs/intro');
  await expect(page.getByRole('link', {name: 'MCP', exact: true})).toHaveAttribute('href', '/mcp/introduction');
  await expect(page.getByRole('link', {name: 'CLI', exact: true})).toHaveAttribute('href', '/agent-cli/introduction');
  await expect(page.getByRole('link', { name: 'API',exact: true})).toHaveAttribute('href', '/docs/api/class-playwright');
});

test('Verify light/dark switch mode', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByLabel('switch between dark and light').click();
  await page.locator('html[data-theme="dark"]').waitFor();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('Verify Header title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
await expect.soft(page.getByRole('heading', { name: 'Playwright enables reliable1' })).toBeVisible();
await expect(page.getByRole('heading', { name: 'Playwright enables reliable' })).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');
});