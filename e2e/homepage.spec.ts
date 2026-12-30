import { expect, test } from '@playwright/test';
import { publicRoutes } from './routes';

test('Given a homepage visit, when it loads, then no console errors or layout overflow occur', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://maps.google.com/**', route => route.fulfill({ contentType: 'text/html', body: 'Map' }));

  await page.goto('/', { waitUntil: 'networkidle' });

  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Dental Implants in Carrollton, GA');
  await expect(page.locator('a[href="tel:+17708320089"]').filter({ visible: true }).first()).toBeInViewport();
});

test('Given the hero, when it is shown, then phones get one photo and desktops can pause the slideshow', async ({ page, isMobile }) => {
  await page.goto('/');
  const pause = page.getByRole('button', { name: 'Pause slideshow' });
  if (isMobile) {
    await expect(pause).toBeHidden();
    await expect(page.getByRole('group', { name: 'Practice photos' }).locator('img:visible')).toHaveCount(1);
    return;
  }
  await pause.click();
  await expect(page.getByRole('button', { name: 'Play slideshow' })).toBeVisible();
  await page.getByRole('button', { name: 'Show photo 3 of 4' }).click();
  await expect(page.getByRole('img', { name: /wraparound porch/ })).toBeVisible();
});

test('Given a phone, when the booking bar is used, then the appointment form is on screen', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The bar is for phones');
  await page.goto('/');
  const bar = page.getByRole('group', { name: 'Quick contact' });
  await expect(bar.getByRole('link', { name: 'Call now' })).toHaveAttribute('href', 'tel:+17708320089');
  await bar.getByRole('link', { name: 'Request appointment' }).click();
  await expect(page).toHaveURL('/contact#appointment');
  await expect(page.getByRole('heading', { name: 'Request an appointment' })).toBeInViewport();
});

test('Given an open mobile menu, when Escape is pressed, then it closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The menu button is for small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('Given a FAQ, when its question is clicked, then the answer opens', async ({ page }) => {
  await page.goto('/patient-info/frequently-asked-questions');
  const answer = page.getByText('Not everyone needs periodontal surgery.');
  await expect(answer).toBeHidden();
  await page.getByText('Will I need surgery?').click();
  await expect(answer).toBeVisible();
});

test('Given client navigation, when a procedure opens, then its title and canonical update', async ({ page }) => {
  await page.goto('/surgical-procedures');
  await page.locator('aside').getByRole('link', { name: 'Crown Lengthening', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Crown Lengthening' })).toBeVisible();
  await expect(page).toHaveTitle(/^Crown Lengthening/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://carrolltonperio.com/surgical-procedures/crown-lengthening');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const route of [...publicRoutes, '/surgical-procedures/dental-implants']) {
    test(`Given no JavaScript, when ${route} opens, then its heading is readable`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByText('Loading...')).toHaveCount(0);
    });
  }
});
