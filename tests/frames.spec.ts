
import { test, expect } from '@playwright/test';

test('Handle iframe', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/iframe');

    // Step 2: Locate the iframe and its text editor
    const editor = page.frameLocator('#mce_0_ifr').locator('body');

    // Step 3: Enter text inside the iframe
    await editor.fill('Learning Playwright');

    // Step 4: Verify the entered text
    await expect(editor).toHaveText('Learning Playwright');

});
