import { expect, test } from '@playwright/test';

test('typing grain toggles the film-grain accent without changing the light palette', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.type('grain');
  await expect(page.locator('html')).toHaveAttribute('data-grain', 'on');

  const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
  expect(accent.toLowerCase()).toBe('#e6533d');
  const paper = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--paper').trim());
  expect(paper.toLowerCase()).toBe('#f7f3ed');

  await page.keyboard.type('grain');
  await expect(page.locator('html')).not.toHaveAttribute('data-grain', 'on');
});

// Real clicks (not element.click() in page JS) so these fail if any layer
// covers the controls — the footer content block once swallowed every tap.
test('the spray can arms paint mode with a real click and Escape disarms it', async ({ page }) => {
  await page.goto('/');
  const arm = page.getByRole('button', { name: 'Spray paint on the wall' });
  await arm.scrollIntoViewIfNeeded();
  await arm.click();
  await expect(page.locator('.spray-wall')).toHaveClass(/is-armed/);

  await page.keyboard.press('Escape');
  await expect(page.locator('.spray-wall')).not.toHaveClass(/is-armed/);
});

test('dragging the spray can from its rack arms paint mode', async ({ page }) => {
  await page.goto('/');
  const arm = page.getByRole('button', { name: 'Spray paint on the wall' });
  await arm.scrollIntoViewIfNeeded();
  const box = (await arm.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 35, box.y + box.height / 2 - 35, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator('.spray-wall')).toHaveClass(/is-armed/);
});

test('a finger can lift the spray can without starting a page scroll', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 382, height: 616 } });
  await page.goto('/');
  const arm = page.locator('[data-spray-arm]');
  await arm.scrollIntoViewIfNeeded();
  const box = (await arm.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (const offset of [12, 24, 35]) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - offset, y: y - offset }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.locator('.spray-wall')).toHaveClass(/is-armed/);
  await page.close();
});

test('the spray can and toolbar are tappable on a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const arm = page.getByRole('button', { name: 'Spray paint on the wall' });
  await arm.scrollIntoViewIfNeeded();
  await arm.click();
  await expect(page.locator('.spray-wall')).toHaveClass(/is-armed/);

  await page.getByRole('button', { name: 'Fat cap' }).click();
  await expect(page.locator('[data-spray-nozzle="fat"]')).toHaveClass(/is-selected/);

  await page.getByRole('button', { name: 'Stop spraying' }).click();
  await expect(page.locator('.spray-wall')).not.toHaveClass(/is-armed/);
});

test('direct hash navigation never leaves portfolio content hidden', async ({ page }) => {
  await page.goto('/#work');
  await expect(page.locator('#work').getByRole('heading', { level: 2 })).toBeVisible();
  await expect(page.locator('#work .experience-list > li').first()).toBeVisible();

  await page.goto('/about#roam');
  await expect(page.locator('#roam')).toBeVisible();
  await expect(page.locator('#roam')).toContainText('Product Engineer');
});

test('typing develop hangs a darkroom print of real page text; Escape and click-away put it away', async ({ page }) => {
  await page.goto('/');
  const statement = (await page.locator('#hero-title').textContent())!.trim();

  await page.keyboard.type('develop');
  const print = page.getByRole('dialog', { name: 'Darkroom print' });
  await expect(print).toBeVisible();
  // Real DOM text, not a picture of it: findable, selectable, and in the a11y tree.
  await expect(print.getByText(statement)).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(print).toHaveCount(0);

  await page.keyboard.type('develop');
  await expect(print).toBeVisible();
  await page.mouse.click(8, 8);
  await expect(print).toHaveCount(0);
});

test('pulling the footer print strip develops the page', async ({ page }) => {
  await page.goto('/');
  const strip = page.getByRole('button', { name: 'Develop print' });
  await strip.scrollIntoViewIfNeeded();
  const box = (await strip.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 4);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y - 24, { steps: 4 });
  await page.mouse.up();
  await expect(page.getByRole('dialog', { name: 'Darkroom print' })).toBeVisible();
});

// Chromium ships HTML-in-Canvas behind a flag until the origin trial ends,
// so this test launches its own flagged browser to cover the canvas path.
test('with HTML-in-Canvas, the print develops on a WebGL canvas that still holds the real text', async ({ playwright, baseURL }) => {
  const browser = await playwright.chromium.launch({ args: ['--enable-blink-features=CanvasDrawElement'] });
  const page = await browser.newPage({ baseURL });
  await page.goto('/');
  test.skip(!(await page.evaluate(() => 'onpaint' in HTMLCanvasElement.prototype)), 'this Chromium has no HTML-in-Canvas');
  const statement = (await page.locator('#hero-title').textContent())!.trim();

  await page.keyboard.type('develop');
  const plate = page.getByRole('dialog', { name: 'Darkroom print' }).locator('canvas');
  await expect(plate.getByText(statement)).toBeAttached();

  // Once developed, the canvas pixels carry the text: not blank paper.
  const { default: sharp } = await import('sharp');
  await expect.poll(async () => {
    const { channels } = await sharp(await plate.screenshot()).stats();
    return channels[0].stdev;
  }, { timeout: 6000 }).toBeGreaterThan(20);
  await browser.close();
});

for (const [width, height] of [[320, 568], [540, 720], [768, 1024], [1180, 820]]) {
  test.describe('film extras at ' + width, () => {
    test.use({ hasTouch: true, isMobile: true, viewport: { width, height }, reducedMotion: 'reduce' });
    test('the footer toggles grain and pulls a dismissible print without a keyboard', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/');
      const film = page.getByRole('button', { name: 'Toggle film grain' });
      await film.tap();
      await expect(film).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('html')).toHaveAttribute('data-grain', 'on');
      await film.tap();
      await expect(film).toHaveAttribute('aria-pressed', 'false');
      const strip = page.getByRole('button', { name: 'Develop print' });
      const box = (await strip.boundingBox())!;
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      const print = page.getByRole('dialog', { name: 'Darkroom print' });
      await expect(print).toContainText('Jordan');
      expect(await print.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      await page.getByRole('button', { name: 'Close print' }).tap();
      await expect(print).toHaveCount(0);
      await page.getByRole('button', { name: 'Spray paint on the wall' }).tap();
      await page.getByRole('button', { name: 'Stop spraying' }).tap();
      await film.tap();
      await expect(page.locator('html')).toHaveAttribute('data-grain', 'on');
      expect(errors).toEqual([]);
    });
  });
}
