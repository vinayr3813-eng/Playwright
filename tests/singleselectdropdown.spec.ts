import{test,expect,Locator} from '@playwright/test';

test('Single Select Dropdown Test', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 1. Select option from single select dropdown by visible text

    // await page.locator('#country').selectOption('India');

    // 2. select option from single select dropdown by value attribute

    //await page.locator('#country').selectOption({value:'India'});

    // 3. select option from single select dropdown by index

    // await page.locator('#country').selectOption({index:3}); // selects option at index 3 i.e Canada

    // 4. select option from single select dropdown by using label

    // await page.locator('#country').selectOption({label:'United States'});


    // check the number of options in the dropdown

    const options:Locator=page.locator('#country option');
    await expect(options).toHaveCount(10);

    // check options present in the dropdown

    const option_texts:string[]=(await options.allTextContents()).map(text=>text.trim());
    console.log(option_texts);
    expect(option_texts).toContain('Japan');
    expect(option_texts).toContain('India');
    expect(option_texts).toContain('United States');

    // print all options in the dropdown

    for(const option_text of option_texts)
        {
            console.log(option_text);
        }
    await page.waitForTimeout(3000);

});