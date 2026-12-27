const { test, expect } = require('@playwright/test');
const BASE = 'https://technifyltd.com';

for (const path of ['/', '/index.html', '/about.html', '/services.html']) {
  test(`page check: ${path}`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const res = await page.goto(BASE + path);
    await page.waitForTimeout(2000);
    expect.soft(res.status(), 'HTTP status').toBeLessThan(400);
    expect.soft(errors, 'console errors').toEqual([]);
    const wrong = (await page.content()).match(/[\w.+-]+@technify\.com/gi) || [];
    expect.soft(wrong, 'ghalat email').toEqual([]);
  });
}

test('links', async ({ page, request }) => {
  await page.goto(BASE);
  await page.waitForTimeout(2000);
  const links = await page.$$eval('a[href]', a => a.map(x => x.href.split('#')[0]));
  const own = [...new Set(links)].filter(u => /^https?:\/\/(www\.)?technifyltd\.com/.test(u));
  expect.soft(own.length, 'koi link nahi mila').toBeGreaterThan(0);
  for (const url of own) expect.soft((await request.get(url)).status(), url).toBeLessThan(400);
});

test('mobile layout', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(BASE);
  await page.waitForTimeout(2000);
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(extra).toBeLessThanOrEqual(1);
});
