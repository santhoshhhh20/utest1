const { chromium } = require('./.preview-tools/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  for (const [width, height] of [[320, 640], [375, 812], [601, 800], [700, 850], [768, 900], [1024, 600], [1024, 768], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto('file:///C:/Users/santh/Desktop/udhayam/index.html');
    await page.locator('.curved-title').evaluate(image => image.decode());
    await page.locator('.brand img').evaluate(image => image.decode());
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const state = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      titleLoaded: document.querySelector('.curved-title').naturalWidth > 0,
      logoLoaded: document.querySelector('.brand img').naturalWidth > 0,
      title: document.querySelector('.curved-title').getBoundingClientRect().toJSON(),
      actions: document.querySelector('.bottom-actions').getBoundingClientRect().toJSON(),
      backgroundMoves: getComputedStyle(document.querySelector('.hero'), '::before').animationName !== 'none' || typeof window.setInkPaused === 'function',
      menuVisible: getComputedStyle(document.querySelector('.menu-toggle')).display !== 'none',
    }));
    if ([375, 601, 700, 768, 1024, 1440].includes(width)) await page.screenshot({ path: `screenshots/title-latest-${width}.png` });
    console.log(width, state);
    if (state.overflow || !state.titleLoaded || !state.logoLoaded || !state.backgroundMoves || state.actions.top <= state.title.bottom || state.actions.bottom > height || state.menuVisible !== (width <= 700)) throw new Error(`Invalid hero layout at ${width}px`);
    if (width === 601) {
      await page.getByRole('button', { name: 'Menu' }).click();
      if (!await page.getByRole('navigation', { name: 'Main navigation' }).isVisible()) throw new Error('Tablet menu did not open');
    }
  }

  await page.getByRole('button', { name: 'Get your pass' }).click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Explore events' }).click();
  await page.getByRole('heading', { name: 'Events' }).waitFor();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  if (await page.locator('#ink').evaluate(element => getComputedStyle(element).display !== 'none')) throw new Error('Reduced motion still uses WebGL');

  const lowPage = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  await lowPage.addInitScript(() => {
    Object.defineProperty(navigator, 'deviceMemory', { value: 2, configurable: true });
    Object.defineProperty(navigator, 'hardwareConcurrency', { value: 2, configurable: true });
  });
  await lowPage.goto('file:///C:/Users/santh/Desktop/udhayam/index.html');
  if (await lowPage.locator('#ink').evaluate(canvas => canvas.width !== 300) || !await lowPage.evaluate(() => document.documentElement.classList.contains('low-power'))) throw new Error('Low-end device started expensive motion');

  console.log('page errors', errors);
  if (errors.length) throw new Error(errors.join('\n'));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
