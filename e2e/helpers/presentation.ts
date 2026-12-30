import { expect, type Locator, type Page } from '@playwright/test';

export async function openImplantPresentation(page: Page) {
  await page.goto('/surgical-procedures');
  await page.getByRole('link', { name: 'Dental Implants', exact: true }).first().click();
  const trigger = page.getByRole('button', { name: 'Open dental implants presentation' });
  const dialog = page.getByRole('dialog');
  // Prerendered buttons are visible a moment before their script is ready.
  await expect(async () => {
    if (!(await dialog.isVisible())) await trigger.click({ timeout: 1000 });
    await expect(dialog).toBeVisible({ timeout: 500 });
  }).toPass();
  return { trigger, dialog, video: dialog.locator('video') };
}

export async function expectVideoPlaying(video: Locator) {
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => {
    return !element.paused && element.currentTime > 0;
  })).toBe(true);
}
