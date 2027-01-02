import { expect, test, type Page } from '@playwright/test';
import { expectVideoPlaying } from './helpers/presentation';
import { publicRoutes } from './routes';

// Linux test machines fall back to a font much wider than those on real phones.
// Arial (or its same-width Linux twin) is close to the iPhone and Android fonts.
const setPhoneLikeFont = (page: Page) => page.addStyleTag({ content: ':root { --font-sans: Arial, sans-serif !important; }' });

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

test('Given any page, when the footer is reached, then it links to Instagram and shows the hours', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: /@carrolltonperio/ })).toHaveAttribute('href', 'https://www.instagram.com/carrolltonperio/');
  await expect(footer.getByText(/Monday & Wednesday: 8:00 am – 5:00 pm/)).toBeVisible();
  await expect(footer.getByText(/Tuesday & Thursday: 8:00 am – 3:00 pm/)).toBeVisible();
});

test('Given common screen widths, when the hours are shown, then each day stays on one line inside the page', async ({ page }) => {
  for (const path of ['/', '/contact']) {
    await page.goto(path);
    await setPhoneLikeFont(page);
    for (const width of [360, 375, 640, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const cells = await page.locator('main dl :is(dt, dd)').evaluateAll(items => items.map(item => {
        const range = document.createRange();
        range.selectNodeContents(item);
        const box = range.getBoundingClientRect();
        return { lines: Math.round(box.height / parseFloat(getComputedStyle(item).lineHeight)), right: box.right };
      }));
      expect(cells).toHaveLength(8);
      for (const cell of cells) {
        expect(cell.lines, `${path} at ${width}px`).toBe(1);
        expect(cell.right, `${path} at ${width}px`).toBeLessThanOrEqual(width);
      }
    }
  }
});

test('Given an open mobile menu, when Escape is pressed, then it closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The menu button is for small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('Given the homepage, when a visit link is used, then it opens the full page', async ({ page }) => {
  for (const [name, path] of [['Meet your doctors', '/our-team'], ['Before your first visit', '/patient-info/frequently-asked-questions']]) {
    await page.goto('/');
    await page.locator('main').getByRole('link', { name }).click();
    await expect(page).toHaveURL(path);
  }
});

test('Given any page, when it is shown, then no text is italic', async ({ page }) => {
  for (const path of publicRoutes) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const italics = await page.locator('body *').evaluateAll(items => items.filter(item => getComputedStyle(item).fontStyle !== 'normal').map(item => item.textContent));
    expect(italics, path).toEqual([]);
  }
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
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.carrolltonperio.com/surgical-procedures/crown-lengthening');
});

test('Given the slideshow, when the next photo shows, then it fades in and slowly zooms', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones show one photo');
  await page.goto('/');
  const photo = page.getByRole('img', { name: /Reception room/ });
  await expect(photo).toBeVisible({ timeout: 8000 });
  const width = async () => (await photo.boundingBox())!.width;
  const start = await width();
  await expect.poll(width, { timeout: 5000 }).toBeGreaterThan(start + 5);
});

test('Given the homepage, when it opens on a computer, then the doctors photo slowly zooms', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones show a still photo');
  await page.goto('/');
  const photo = page.getByRole('img', { name: /outside the Carrollton Periodontics office/ });
  const start = (await photo.boundingBox())!;
  await expect.poll(async () => (await photo.boundingBox())!.width, { timeout: 5000 }).toBeGreaterThan(start.width + 10);
  expect(Math.abs((await photo.boundingBox())!.y - start.y)).toBeLessThan(1);
});

test('Given a slideshow dot, when it is clicked, then that photo keeps zooming', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones show one photo');
  await page.goto('/');
  await page.getByRole('button', { name: 'Show photo 3 of 4' }).click();
  const photo = page.getByRole('img', { name: /wraparound porch/ });
  const width = async () => (await photo.boundingBox())!.width;
  const start = await width();
  await expect.poll(width, { timeout: 5000 }).toBeGreaterThan(start + 5);
});

for (const [route, name] of [
  ['/about', /Portrait of Dr. Hazeka/], ['/our-team/staff', /Portrait of/], ['/our-team/office-tour', 'Office photo 1'],
  ['/surgical-procedures/crown-lengthening', 'Crown Lengthening'], ['/periodontal-disease', /./],
] as const) {
  test(`Given ${route}, when a photo is hovered, then it zooms slightly inside its frame`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'Touch screens have no hover');
    await page.goto(route);
    const photo = page.locator('main').getByRole('img', { name }).first();
    await photo.scrollIntoViewIfNeeded();
    const width = async () => (await photo.boundingBox())!.width;
    const start = await width();
    await photo.hover();
    await expect.poll(async () => (await width()) / start).toBeGreaterThan(1.04);
  });
}

for (const route of ['/surgical-procedures/gingival-grafting', '/periodontal-disease', '/tmj']) {
  test(`Given ${route}, when its video is scrolled to, then it plays once without sound`, async ({ page }) => {
    await page.goto(route);
    const video = page.locator('main video');
    await video.scrollIntoViewIfNeeded();
    await expectVideoPlaying(video);
    expect(await video.evaluate((element: HTMLVideoElement) => [element.muted, element.loop])).toEqual([true, false]);
  });
}

test('Given a page script is missing, when the page opens or is navigated to, then it is still readable', async ({ page }) => {
  await page.route('**/assets/scripts/Contact-*.js', route => route.fulfill({ status: 404, body: '' }));
  const heading = page.getByRole('heading', { level: 1, name: 'Get in touch.' });
  await page.goto('/contact', { waitUntil: 'networkidle' });
  await expect(heading).toBeVisible();

  await page.goto('/');
  await page.evaluate(() => sessionStorage.clear());
  await page.locator('footer a[href="/contact"]').click();
  await expect(heading).toBeVisible();
});

test('Given content below the screen, when it is scrolled to, then it rises into place', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Phones use a lighter effect');
  await page.goto('/');
  const text = page.getByRole('heading', { name: 'What patients say' }).locator('..');
  await expect(text).toHaveCSS('opacity', '0');
  await text.scrollIntoViewIfNeeded();
  await expect(text).toHaveCSS('opacity', '1');
});

test('Given a section, when another topic is chosen, then the sidebar stays while the topic changes', async ({ page }) => {
  await page.goto('/surgical-procedures');
  await page.locator('aside').evaluate(element => { element.dataset.same = 'yes'; });
  await page.locator('aside').getByRole('link', { name: 'Crown Lengthening', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Crown Lengthening' })).toBeVisible();
  await expect(page.locator('aside')).toHaveAttribute('data-same', 'yes');
});

test('Given reduced motion, when the page opens, then nothing waits to animate', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What patients say' }).locator('..')).toHaveCSS('opacity', '1');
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

for (const [width, height] of [[390, 844], [390, 664], [360, 640]]) {
  test(`headline and booking button show without scrolling at ${width}x${height}`, async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phones only');
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await setPhoneLikeFont(page);
    const bar = (await page.getByRole('group', { name: 'Quick contact' }).boundingBox())!;
    for (const item of [page.locator('h1'), page.locator('main').getByRole('link', { name: 'Request Appointment', exact: true }).first()]) {
      const box = (await item.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(bar.y);
    }
  });
}
