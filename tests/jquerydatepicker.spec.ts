import{test,expect,Locator, Page} from '@playwright/test';


async function selectDate(targetYear:string, targetMonth:string, targetDate:string, page:Page, isFuture:boolean)
{
    while(true)
    {
        const currentmonth=await page.locator('.ui-datepicker-month').textContent();
        const currentyear=await page.locator('.ui-datepicker-year').textContent();

        if(currentmonth===targetMonth && currentyear===targetYear)
        {
            break;
        }
        if (isFuture)
        {
            // future date

            await page.locator('.ui-datepicker-next').click();

        }
        else
        {
            // past date

        await page.locator('.ui-datepicker-prev').click();

        }
        await page.waitForTimeout(3000);
         
    }

    const alldates=await page.locator(".ui-datepicker-calendar td").all();

    for(let dt of alldates)
    {
        const datetext=await dt.innerText();
        if (datetext===targetDate)
        {
            await dt.click()
            break;
        }
    }

}

test('jquery date picker', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    const dateinput:Locator=page.locator('#datepicker');
    expect(dateinput).toBeVisible();

    //  Approach 1 using fill method

    // dateinput.fill("06/11/2026");

    // await page.waitForTimeout(5000);

    // Approach 2 using date picker

    await dateinput.click()

    // select target date
    const month="May"
    const year="2025"
    const date="12"

    await selectDate(year,month,date,page,false)  // furure date -- true and past date -- false


    const expecteddate='05/12/2026'
    await expect(dateinput).toHaveValue(expecteddate);

    await page.waitForTimeout(3000);



})