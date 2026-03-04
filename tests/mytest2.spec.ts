import {test, expect} from '@playwright/test';

// fixture - global variable :page, browswer

test('Verify Page UL', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');
    let url = await page.url();
    console.log('Page URL is: ' + url);
    await expect(page).toHaveURL(/testautomationpractice/);

}
);