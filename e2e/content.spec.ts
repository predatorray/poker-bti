import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // The player isn't under test, and the network may not be there.
  await page.route(/youtube/, (route) => route.abort());
});

test('the header leads to every section on any screen', async ({ page, isMobile }) => {
  await page.goto('/');
  const sections = [
    ['types', '16 types of poker players'],
    ['learn', "Learn Texas Hold'em"],
    ['videos', 'Famous poker hands'],
    ['news', 'Poker news'],
    ['glossary', 'Poker glossary'],
    ['community', 'Where poker players hang out'],
  ];
  for (const [key, heading] of sections) {
    if (isMobile) {
      await page.getByTestId('header-menu-button').click();
      await page.getByTestId(`menu-${key}-link`).click();
    } else {
      await page.getByTestId(`header-${key}-link`).click();
    }
    await expect(page.locator('h1')).toHaveText(heading);
    await expect(page).toHaveURL(`/${key}/`);
  }
});

test('a guide loads after client-side navigation and switches language in place', async ({ page }) => {
  await page.goto('/learn/');
  await page.getByTestId('guide-tile-pot-odds').click();
  await expect(page.getByTestId('guide-body')).toContainText('rule of 2 and 4', { ignoreCase: true });
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await page.getByTestId('language-menu-button').click();
  await page.getByTestId('language-option-zh').click();
  await expect(page).toHaveURL('/zh/learn/pot-odds/');
  await expect(page.getByTestId('guide-body')).toContainText('二四法则');
});

test('glossary links land on the term, and the filter narrows the list', async ({ page }) => {
  await page.goto('/videos/hansen-negreanu-quads/');
  await page.getByTestId('video-body').getByRole('link', { name: 'cooler' }).click();
  await expect(page).toHaveURL('/glossary/#cooler');
  await expect(page.locator('#cooler')).toBeInViewport();

  await page.getByTestId('glossary-filter').fill('按钮');
  await expect(page.locator('dt')).toHaveCount(1);
  await expect(page.locator('dt')).toContainText('button');
  await page.getByTestId('glossary-filter').fill('zzz');
  await expect(page.getByText('Nothing here matches "zzz".')).toBeVisible();
});

test('a hand page embeds its video and shows the cards', async ({ page }) => {
  await page.goto('/videos/moneymaker-farha-2003/');
  await expect(page.locator('iframe')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/EUxk1P172Xc',
  );
  await expect(page.getByTestId('video-table').getByRole('img')).toHaveCount(2 + 2 + 5);
});

test('wide content fits the narrowest phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of [
    '/',
    '/learn/hand-rankings/',
    '/learn/starting-hands/',
    '/learn/pot-odds/',
    '/videos/royal-flush-vs-quad-aces-2008/',
    '/glossary/',
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBe(0);
  }
});

test('unknown guides and hands go to their section', async ({ page }) => {
  await page.goto('/learn/nope/');
  await expect(page).toHaveURL('/learn/');
  await page.goto('/videos/nope/');
  await expect(page).toHaveURL('/videos/');
});

test('a result suggests guides for its four letters', async ({ page }) => {
  await page.goto('/result/MCVT/');
  const tiles = page.getByTestId('result-guides').getByRole('link');
  await expect(tiles).toHaveCount(4);
  await tiles.first().click();
  await expect(page).toHaveURL('/learn/starting-hands/');
});

test('the page stays readable if its content chunk cannot be fetched', async ({ page }) => {
  await page.route(/static\/js\/(?!main)/, (route) => route.abort());
  await page.goto('/learn/pot-odds/');
  await expect(page.getByTestId('guide-body')).toContainText('rule of 2 and 4', { ignoreCase: true });
});
