import {test, expect} from '@playwright/test';

// fixture - global variable :page, browswer

test('Verify Page Title', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');
    let title = await page.title();
    console.log('Page Title is: ' + title);
    await expect(page).toHaveTitle('Automation Testing Practice');

}
);