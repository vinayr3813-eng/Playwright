
import{test,expect,Locator} from '@playwright/test';

test('Verify dropdown contains duplicates', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropdownoptions:Locator=page.locator('#animals> option');   //no duplicates

    // const dropdownoptions:Locator=page.locator('#colors> option');  // has duplicates

    const option_texts:string[]=(await dropdownoptions.allTextContents()).map(text=>text.trim());

    const myset=new Set <string>();   // set to store unique values
    const duplicates:string[]=[];      // array to store duplicate values

    for(const text of option_texts)
        {
            if(myset.has(text))
                {
                    duplicates.push(text);
                }
            else
                {
                    myset.add(text);
                }
        }

    console.log('All Options:',option_texts);
    console.log('Duplicate Options:',duplicates);

    if(duplicates.length>0)
        {
            console.log(`Dropdown has ${duplicates.length} duplicate options.`);
        }
    else
        {
            console.log('Dropdown has no duplicate options.');
        }

    expect(duplicates.length).toBe(0);




})