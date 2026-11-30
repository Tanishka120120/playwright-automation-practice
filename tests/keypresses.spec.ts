
import { test, expect } from '@playwright/test';

test('Handle Keyboard Actions', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/key_presses');

    // Step 2: Locate the input field
    const input = page.locator('#target');

    // Step 3: Enter text
    await input.fill('Playwright');

    // Step 4: Press Backspace
    await input.press('Backspace');

    // Step 5: Verify the result
    await expect(input).toHaveValue('Playwrigh');

});
