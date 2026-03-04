import{test,expect,Locator} from '@playwright/test';

test('Multi Select Dropdown Test', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 1. Select option from single select dropdown by visible text
    // await page.locator('#colors').selectOption(['Red','Blue','Green']);

    // 2. select option from single select dropdown by value attribute
    // await page.locator('#colors').selectOption([{value:'red'},{value:'green'},{value:'white'}]);
    // await page.locator('#colors').selectOption(['red','blue','green']);

    // 3. select option from single select dropdown by label
    // await page.locator('#colors').selectOption([{label:'Red'},{label:'Green'},{label:'White'}]);

    // 4. select option from single select dropdown by index
    // await page.locator('#colors').selectOption([{index:0},{index:2},{index:4}]); // selects option at index 0,2,4 i.e Red, Green, White

    // check the number of options in the dropdown
    const options:Locator=page.locator('#colors option');
    await expect(options).toHaveCount(7);

    // check options present in the dropdown
    const option_texts:string[]=(await options.allTextContents()).map(text=>text.trim());
    console.log(option_texts);
    expect(option_texts).toContain('Red');
    expect(option_texts).toContain('Green');
    expect(option_texts).toContain('White');

    // print all options in the dropdown
    for(const option_text of option_texts)
        {
            console.log(option_text);
        }

    await page.waitForTimeout(5000);


});