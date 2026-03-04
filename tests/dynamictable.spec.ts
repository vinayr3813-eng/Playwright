import{test,expect,Locator} from '@playwright/test';

test('Dynamic Tables', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://practice.expandtesting.com/dynamic-table');

    const table:Locator=page.locator('table.table tbody');

    await expect(table).toBeVisible();

    // select all the rows and find the number of rows

    const row:Locator[]=await table.locator('tr').all();

    console.log('Number of rows in table:',row.length);
    expect(row).toHaveLength(4);

    // step 1 - for chrome process get cpu load

    let cpuload='';
    for(const r of row)
        {
            const processname:string=await r.locator('td').nth(0).innerText();
            if(processname==='Chrome')
                {
                    cpuload=await r.locator('td:has-text("%")').innerText();
                    console.log('CPU load for chrome process:',cpuload);
                    break
                }
        }

    // step2 compare it with value in the yellow box

    let yellowboxvalue:string=await page.locator('#chrome-cpu').innerText();
    console.log('Value in yellow box:',yellowboxvalue);

    if(yellowboxvalue.includes(cpuload))
        {
            console.log('CPU load value in yellow box matches with table value');
        }
    else
        {
            console.log('CPU load value in yellow box does not match with table value');
        }

    expect(yellowboxvalue).toContain(cpuload);


    await page.waitForTimeout(5000);

});