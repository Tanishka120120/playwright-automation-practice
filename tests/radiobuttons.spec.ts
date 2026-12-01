
import { test, expect } from '@playwright/test';

test('Handle Radio Buttons', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/radio_buttons');

    // Step 2: Locate the Blue radio button
    const blueRadio = page.locator('#blue');

    // Step 3: Select Blue
    await blueRadio.check();

    // Step 4: Verify Blue is selected
    await expect(blueRadio).toBeChecked();

    // Step 5: Verify Red is not selected
    await expect(page.locator('#red')).not.toBeChecked();

});
