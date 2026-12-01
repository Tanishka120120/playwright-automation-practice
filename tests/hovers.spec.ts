
import { test, expect } from '@playwright/test';

test('Handle Mouse Hover', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/hovers');

    // Step 2: Locate the first image
    const firstImage = page.locator('.figure').first();

    // Step 3: Hover over the image
    await firstImage.hover();

    // Step 4: Verify the hidden text appears
    await expect(firstImage.locator('h5'))
        .toHaveText('name: user1');

});
