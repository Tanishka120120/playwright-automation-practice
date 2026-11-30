
import { test, expect } from '@playwright/test';

test('Handle New Tab', async ({ page, context }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/windows');

    // Step 2: Wait for a new page to open and click the link
    const pagePromise = context.waitForEvent('page');

    await page.getByText('Click Here').click();

    // Step 3: Capture the newly opened tab
    const newPage = await pagePromise;

    // Step 4: Verify the new tab's heading
    await expect(newPage.locator('h3')).toHaveText('New Window');

});
