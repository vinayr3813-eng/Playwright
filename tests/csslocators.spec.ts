import{test,expect,Locator} from '@playwright/test';

test('Verify css locators Locators Test', async({page})=>{
    // Navigate to the URL
    await page.goto('https://demowebshop.tricentis.com/'); 

    // tag id locator

    // const searchbox:Locator=page.locator('input#small-searchterms');
    // await searchbox.fill('Laptop');
    // 
    
    // await expect(page.locator('input#small-searchterms')).toBeVisible();
    // await page.locator('input#small-searchterms').fill('Laptop');

    // tag with class locator

    // await page.locator('.search-box-text').fill('T-shirt');

    // tag with attribute locator

    //await page.locator('input[name=q]').fill('Smartphone');
    //await page.locator('[name=q]').fill('Smartphone');

    // tag with attribute and value locator

    //await page.locator('input.search-box-text[value="Search store"]').fill('Headphones');
    //await page.locator('.search-box-text[value="Search store"]').fill('Headphones');




    await page.waitForTimeout(5000);

});