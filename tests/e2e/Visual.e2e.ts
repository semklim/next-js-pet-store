import { expect, takeSnapshot, test } from '@chromatic-com/playwright';

test.describe('Visual testing', () => {
  test.describe('Static pages', () => {
    test('should take screenshot of the homepage', async ({ page }, testInfo) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', { name: 'Pet Catalog' }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the Ukrainian homepage', async ({ page }, testInfo) => {
      await page.goto('/uk');

      await expect(
        page.getByRole('heading', { name: 'Каталог тварин' }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });
  });
});
