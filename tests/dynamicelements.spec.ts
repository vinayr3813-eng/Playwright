import {test, expect, Locator} from '@playwright/test';

// using x-path

/*
test('XPath Element Location Test', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    // loop to click the button 5 times

    for(let i=1; i<=5; i++){
        let button: Locator=page.locator("//button[text()='STOP' or text()='START']")

        // let button = await page.locator("//button[@name='start')]");
        // let button = await page.locator("//button[@name='start' or @name='stop']");
        // let button = await page.locator("//button[contains(@name='st')]");
        // let button = await page.locator("//button[starts-with(@name='st')]");

        // click the button
        await button.click();

        // wait for 2 seconds to observe the change
        await page.waitForTimeout(2000); // wait for 1 second between clicks
    }
});
*/

// using css selectors

/*
test('CSS Location Test', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    // loop to click the button 5 times

    for(let i=1; i<=5; i++){
        let button: Locator=page.locator("button[name='start'], button[name='stop']");

        // click the button
        await button.click();

        // wait for 2 seconds to observe the change
        await page.waitForTimeout(2000); // wait for 1 second between clicks
    }
});

*/

// using playwright specific locators

test('Handle dynamic elements using pw locators', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    // loop to click the button 5 times

    for(let i=1; i<=5; i++){
        // locate the button using Role and dynamic name
        let button: Locator=page.getByRole('button', { name: /START|STOP/});

        // click the button
        await button.click();

        // wait for 2 seconds to observe the change
        await page.waitForTimeout(2000); // wait for 1 second between clicks
    }
});

