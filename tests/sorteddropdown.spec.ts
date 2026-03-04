import{test,expect,Locator} from '@playwright/test';

test('Verify dropdown is sorted', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropdownoptions:Locator=page.locator('#animals> option');

    // const dropdownoptions:Locator=page.locator('#colors> option');

    const option_texts:string[]=(await dropdownoptions.allTextContents()).map(text=>text.trim());
    const originallist:string[]=[...option_texts];
    const sortedlist:string[]=[...option_texts.sort()];   // ... spread operator to create a copy of the array before sorting

    expect(originallist).toEqual(sortedlist);

    console.log('Original Options:',originallist);
    console.log('Sorted Options:',sortedlist);

})