import{test,expect,Locator} from '@playwright/test';

test('Pagination-read data from all the table pages', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');


    let hasmorepages=true;
    while(hasmorepages)
        {
            const rows =await page.locator('#example tbody tr').all();
            for(const row of rows)
                {
                    
                    console.log(await row.innerText());
                }

            const nextbutton:Locator=page.locator('button[aria-label="Next"]');
            const isdisabled=await nextbutton.getAttribute('class');  // dt pagination button_disabled

            if(isdisabled ?.includes('disabled'))
                {
                    hasmorepages=false;
                    console.log('No more pages to navigate');
                }
            else
                {
                    await nextbutton.click();
                    await page.waitForTimeout(2000); // wait for 2 seconds for the next page to load
                }
        }

});



test('Filter the rows and check the row count', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    const dropdown:Locator=page.locator('#dt-length-0');
    await dropdown.selectOption({label:'25'}); // select 25 rows per page
    
    // Approach 1
    const rows=await page.locator('#example tbody tr').all();
    expect(rows.length).toBe(25);   //assertion

    // Approach 2
    const rowlocator:Locator=page.locator('#example tbody tr');
    await expect(rowlocator).toHaveCount(25); // assertion

});

test.only('Search for specific data in a table', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');

    const searchbox:Locator=page.locator('#dt-search-0');
    await searchbox.fill('paul byrd');
    await page.waitForTimeout(5000);

    const rows=await page.locator('#example tbody tr').all();
    if(rows.length>=1)
    {
        let matchfound=false;
        for(let row of rows)
            {
                const text=await row.innerText();
                if (text.toLowerCase().includes('paul Byrd'))
                {
                    matchfound=true;
                    console.log('Match found:',text);
                    break;
                }
            
            }
            expect(matchfound).toBe(true);  // alternative assertion
        // expect(matchfound).toBeTruthy();
    }
    else
        {
            console.log('No rows found for the search criteria');
        }
    
    

});