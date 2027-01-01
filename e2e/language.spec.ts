import { test, expect } from '@playwright/test';

test('switching language moves to the matching URL and keeps quiz progress', async ({ page }) => {
  await page.goto('/test/');
  await page.getByTestId('wizard-option-1').click();
  await page.getByTestId('wizard-next-button').click();
  await expect(page.getByTestId('wizard-progress-text')).toHaveText('Question 2 of 12');

  await page.getByTestId('language-menu-button').click();
  await page.getByTestId('language-option-zh').click();
  await expect(page).toHaveURL(/\/zh\/test\/$/);
  await expect(page.getByTestId('wizard-progress-text')).toHaveText('第 2 题 / 共 12 题');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');

  await page.getByTestId('wizard-prev-button').click();
  await expect(page.getByTestId('wizard-next-button')).toBeEnabled();
});

test('a saved preference applies to the default URLs', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('footer-language-zh').click();
  await expect(page).toHaveURL(/\/zh\/$/);

  await page.goto('/types/');
  await expect(page).toHaveURL(/\/zh\/types\/$/);
});

test('an English browser stays on a Chinese URL', async ({ page }) => {
  await page.goto('/zh/');
  await expect(page.getByTestId('start-test-button')).toHaveText('开始测试');
  await page.getByTestId('start-test-button').click();
  await expect(page).toHaveURL(/\/zh\/test\/$/);
});

for (const locale of ['zh-TW', 'zh-HK']) {
  test.describe(`with a ${locale} browser`, () => {
    test.use({ locale });

    test('the default URLs switch to Traditional Chinese on arrival', async ({ page }) => {
      await page.goto('/result/NSGI/?utm_source=x');
      await expect(page).toHaveURL(/\/zh-hant\/result\/NSGI\/\?utm_source=x$/);
      await expect(page.getByTestId('result-type-name')).toHaveText('賽博殺手');
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');
    });

    test('a Simplified URL stays Simplified', async ({ page }) => {
      await page.goto('/zh/');
      await expect(page.getByTestId('start-test-button')).toHaveText('开始测试');
      await page.getByTestId('start-test-button').click();
      await expect(page).toHaveURL(/\/zh\/test\/$/);
    });
  });
}

test.describe('with a Chinese browser', () => {
  test.use({ locale: 'zh-CN' });

  test('the default URLs switch to Chinese on arrival', async ({ page }) => {
    await page.goto('/result/NSGI/?utm_source=x');
    await expect(page).toHaveURL(/\/zh\/result\/NSGI\/\?utm_source=x$/);
    await expect(page.getByTestId('result-type-name')).toHaveText('赛博杀手');
  });

  test('?lang=en overrides the browser language', async ({ page }) => {
    await page.goto('/?lang=en');
    await expect(page.getByTestId('start-test-button')).toHaveText('Take the Test');
    await page.getByTestId('start-test-button').click();
    await expect(page.getByTestId('wizard-progress-text')).toHaveText('Question 1 of 12');
  });
});
