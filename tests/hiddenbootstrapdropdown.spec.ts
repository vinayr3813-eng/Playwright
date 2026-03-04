import{test,expect,Locator} from '@playwright/test';

test('boot strap dropdown', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    //click on PIM
    await page.getByText('PIM').click();

    //click on  job title dropdown
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(5000); // wait for 5 seconds

    //get all options from dropdown
    const options:Locator=page.locator('div[role="listbox"] span');
    const count=await options.count();
    console.log('Total options in dropdown:',count);

    //print all options

    console.log('all TextContents:',await options.allTextContents());
    console.log('Printing all options:');   
    for(let i=0;i<count;i++)
        {
            console.log(await options.nth(i).textContent());
        }

    // select/ click on Software Engineer
    for(let i=0;i<count;i++)
        {
            const text=await options.nth(i).textContent();
            if(text == 'Software Engineer')
                {
                    await options.nth(i).click();
                    break;
                }
        }

    await page.waitForTimeout(5000); // wait for 5 seconds

})