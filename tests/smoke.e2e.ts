import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('homepage loads with hero and navigation', async ({
  app,
  browser,
  screen,
}) => {
  await app.open('/');
  await expect(browser).toHaveTitle(/meet\.js/i);
  await expect(screen.getByRole('navigation', 'Main navigation')).toBeVisible();
  await expect(browser.locator('h1').first()).toBeVisible();
});

test('navigates to key pages', async ({ app, browser }) => {
  await app.open('/about');
  await expect(browser).toHaveURL(/\/about\/?$/);
  await expect(browser.locator('h1').first()).toBeVisible();

  await app.open('/events');
  await expect(browser).toHaveURL(/\/events\/?$/);
  await expect(browser.locator('h1').first()).toBeVisible();
});
