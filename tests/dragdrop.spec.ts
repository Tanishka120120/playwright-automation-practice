
import { test, expect } from '@playwright/test';

test('Handle Drag and Drop', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

    // Step 2: Locate source and target elements
    const source = page.locator('#column-a');
    const target = page.locator('#column-b');

    // Step 3: Perform drag and drop
    await source.dragTo(target);

    // Step 4: Verify that the columns have swapped
    await expect(page.locator('#column-a header')).toHaveText('B');
    await expect(page.locator('#column-b header')).toHaveText('A');

});
