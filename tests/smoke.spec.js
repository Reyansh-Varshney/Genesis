import { test, expect } from '@playwright/test';

const ROUTES = [
  '/',
  '/origin',
  '/evolution',
  '/cosmos',
  '/civilization',
  '/future',
  '/archive',
  '/archive/fire',
  '/archive/earth',
  '/about',
];

function collectErrors(page) {
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText || ''}`));
  return errors;
}

test.describe('routes load without errors', () => {
  for (const route of ROUTES) {
    test(route, async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(route, { waitUntil: 'networkidle' });
      await page.waitForSelector('main#view h1, main#view .page-title, main#view .hero-title', { timeout: 10000 });
      await page.waitForTimeout(500);
      expect(errors.filter((e) => !e.includes('fonts.gstatic') && !e.includes('net::ERR_FAILED')), errors.join('\n')).toEqual([]);
    });
  }
});

test('direct URL load and client navigation both work', async ({ page }) => {
  await page.goto('/origin', { waitUntil: 'networkidle' });
  await expect(page.locator('.page-title')).toHaveText(/ORIGIN/i);
  await page.locator('.nav-links a[href="/future"]').click();
  await expect(page.locator('.page-title')).toHaveText(/FUTURE/i);
  await expect(page).toHaveURL(/\/future$/);
});

test('back and forward navigation', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.nav-links a[href="/archive"]').click();
  await expect(page.locator('.page-title')).toHaveText(/ARCHIVE/i);
  await page.locator('.nav-links a[href="/future"]').click();
  await expect(page.locator('.page-title')).toHaveText(/FUTURE/i);
  await page.goBack();
  await expect(page.locator('.page-title')).toHaveText(/ARCHIVE/i);
  await page.goBack();
  await expect(page.locator('.hero-title')).toHaveText(/GENESIS/i);
  await page.goForward();
  await expect(page.locator('.page-title')).toHaveText(/ARCHIVE/i);
});

test('archive filtering, search and detail next-link', async ({ page }) => {
  await page.goto('/archive', { waitUntil: 'networkidle' });
  await page.locator('.arc-chip[data-cat="COSMOS"]').click();
  await expect(page.locator('.arc-card')).toHaveCount(10);
  await page.locator('.arc-chip[data-cat="ALL"]').click();
  await page.locator('#arcInput').fill('fire');
  await expect(page.locator('.arc-card')).toHaveCount(1);
  await page.locator('#arcInput').fill('');
  await page.locator('.arc-card', { hasText: 'Fire' }).click();
  await expect(page).toHaveURL(/\/archive\/fire$/);
  await expect(page.locator('.detail-title')).toHaveText(/FIRE/i);
  await page.locator('.next-card').click();
  await expect(page).toHaveURL(/\/archive\/writing$/);
});

test('no horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, `route ${route} overflows horizontally by ${overflow}px`).toBeLessThanOrEqual(1);
  }
});

test('reduced motion renders static hero without errors', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForSelector('canvas#heroCanvas');
  await page.waitForTimeout(1200);
  await expect(page.locator('.hero-title')).toHaveText(/GENESIS/i);
  expect(errors.filter((e) => !e.includes('fonts.gstatic')), errors.join('\n')).toEqual([]);
});

test('page transitions leave one route mounted', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.nav-links a[href="/cosmos"]').click();
  await page.waitForTimeout(1400);
  await expect(page.locator('.page-title')).toHaveText(/COSMOS/i);
  await page.locator('.nav-links a[href="/evolution"]').click();
  await page.waitForTimeout(1400);
  await expect(page.locator('.page-title')).toHaveText(/EVOLUTION/i);
  const canvases = await page.locator('#view canvas').count();
  expect(canvases).toBe(0);
});