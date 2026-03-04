import{test,expect,Locator} from '@playwright/test';

test('Auto suggest dropdown', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://flipkart.com/');

    await page.locator('input[name="q"]').fill('iphone');
    page.waitForTimeout(5000);  // wait for 5 seconds to load suggestions

    // get all suggested options -- ctrl+shift+p  on DOM -- emulate focussed page

    const options:Locator=page.locator('ul>li');
    const count=await options.count();
    console.log('Total suggestions:',count);

    // print all suggestions

    console.log('5 th option is:',await options.nth(5).innerText());

    console.log('Printing All suggestions:');

    for(let i=0;i<count;i++)
        {
            
            const option_text=await options.nth(i).textContent();
            // const option_text=await options.nth(i).innerText();
        }

    // select/click on iphone 14 pro max
    for(let i=0;i<count;i++)
        {
            const text=await options.nth(i).textContent();
            if(text && text.includes('iphone 14 pro max'))
                {
                    await options.nth(i).click();
                    break;
                }
        }

})