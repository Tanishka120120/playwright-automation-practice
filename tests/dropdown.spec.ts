
import { test, expect } from '@playwright/test';

test('Handle Dropdown', async ({ page }) => {

    // Step 1: Open website
    await page.goto(
        'https://the-internet.herokuapp.com/dropdown'
    );

    /* Step 2: Locate dropdown and select Option 1
    await page.locator('#dropdown').selectOption('1');

    // Step 3: Verify selected option
    await expect(page.locator('#dropdown'))
        .toHaveValue('1');*/
    await page.getByRole('combobox').selectOption('2');
    await expect(page.getByRole('combobox'))
    .toHaveValue('2');

});
