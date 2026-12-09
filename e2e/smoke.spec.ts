import { expect, test } from '@playwright/test';

for (const path of ['/']) {
  test(`${path} opens without runtime errors or horizontal overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      // Failed requests are logged by the browser itself; app errors are not.
      if (m.type() === 'error' && !m.text().startsWith('Failed to load resource'))
        errors.push(`console.error: ${m.text()}`);
    });

    const res = await page.goto(path);
    expect(res?.status()).toBeLessThan(400);
    await page.waitForLoadState('load');
    await page.waitForTimeout(1500);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(errors).toEqual([]);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
