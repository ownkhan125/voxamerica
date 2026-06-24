const { chromium } = require('playwright');
const TARGET_URL = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  const errors = [];
  page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`CONSOLE: ${msg.text().slice(0,200)}`);
  });

  console.log('=== Warm up gallery + a couple of details ===');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${TARGET_URL}/social-media-posts`, { waitUntil: 'domcontentloaded', timeout: 240000 });
  await page.waitForTimeout(8000);
  await page.goto(`${TARGET_URL}/social-media-posts/feed-01`, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await page.waitForTimeout(5000);
  await page.goto(`${TARGET_URL}/social-media-posts/story-01`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  const viewports = [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'tablet-s', width: 768, height: 1024 },
    { name: 'tablet-l', width: 1024, height: 768 },
    { name: 'desktop', width: 1440, height: 900 },
  ];

  for (const v of viewports) {
    console.log(`\n=== ${v.name} (${v.width}x${v.height}) ===`);
    await page.setViewportSize({ width: v.width, height: v.height });

    await page.goto(`${TARGET_URL}/social-media-posts`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(4000);
    const overflow = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      win: window.innerWidth,
    }));
    console.log(`  gallery overflow ${overflow.doc <= overflow.win + 1 ? '✓' : `⚠ ${overflow.doc}/${overflow.win}`}`);
    await page.screenshot({ path: `/tmp/socialsys-${v.name}-gallery.png` });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `/tmp/socialsys-${v.name}-grid.png` });

    await page.goto(`${TARGET_URL}/social-media-posts/feed-08`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3500);
    const ov2 = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, win: window.innerWidth }));
    console.log(`  feed-08 detail overflow ${ov2.doc <= ov2.win + 1 ? '✓' : `⚠ ${ov2.doc}/${ov2.win}`}`);
    await page.screenshot({ path: `/tmp/socialsys-${v.name}-feed-detail.png` });

    await page.goto(`${TARGET_URL}/social-media-posts/story-03`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3500);
    const ov3 = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, win: window.innerWidth }));
    console.log(`  story-03 detail overflow ${ov3.doc <= ov3.win + 1 ? '✓' : `⚠ ${ov3.doc}/${ov3.win}`}`);
    await page.screenshot({ path: `/tmp/socialsys-${v.name}-story-detail.png` });
  }

  console.log('\n=== Filter interactions ===');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${TARGET_URL}/social-media-posts`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await page.locator('button:has-text("Story")').first().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: '/tmp/socialsys-filter-story.png' });
  console.log('  filtered Story tab');

  await page.locator('input[type="search"]').fill('quote');
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/tmp/socialsys-search-quote.png' });
  console.log('  search quote');

  console.log('\n--- JS errors ---');
  if (!errors.length) console.log('✓ none');
  else errors.slice(0,15).forEach((e)=>console.log(e));

  await browser.close();
})();
