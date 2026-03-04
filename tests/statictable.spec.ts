import{test,expect,Locator} from '@playwright/test';

test('Static Tables', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    const table:Locator=page.locator('table[name="BookTable"] tbody');

    await expect(table).toBeVisible();
    
    // count rows in a table

    // const row:Locator=page.locator('table[name="BookTable"] tbody tr');  // returns all rows including header row
    const row:Locator=table.locator('tr');    //chaining of locators
    await expect(row).toHaveCount(7); // approach 1

    const rowcount:number=await row.count(); // approach 2
    console.log('Total rows in table:',rowcount);   
    expect(rowcount).toBe(7);  // approach 2

    // count columns in a table

    //  const table:Locator=page.locator('table[name="BookTable"] tbody tr th'); // returns all columns including header columns

    const column:Locator=row.locator('th'); // chaining of locators
    await expect(column).toHaveCount(4); // approach 1

    const columncount:number=await column.count(); // approach 2
    console.log('Total columns in table:',columncount);
    expect(columncount).toBe(4); // approach 2

    // read all the data from 2nd row

    const secondrow:Locator=row.nth(2).locator('td');    // index starts from 0

    const secondrowtext:string[]=await secondrow.allInnerTexts();
    console.log('Data from 2nd row:',secondrowtext);

    await expect(secondrow).toHaveText(['Learn Java', 'Mukesh', 'Java', '500' ]); //assertion

    console.log('printing 2 nd row data using for loop');

    for(let text of secondrowtext)
        {
            console.log(text);
        }

    // read all the data from table excluding header row

    console.log('printing all table data excluding header row');

    const allrows=await row.all();  // get all rows as locator array

    for(let row of allrows.slice(1)) // exclude header row
    {
        const cols=await row.locator('td').allInnerTexts();
        console.log(cols.join('\t')); // tab space between columns
    }

    // print book names whose author is 'Mukesh'

    console.log('printing book names whose author is Mukesh');
    const mukeshbooks:string[]=[];
    for(let row of allrows.slice(1)) // exclude header row
    {
        const cells=await row.locator('td').allInnerTexts();
        const author=cells[1]; // author is in 2nd column
        const book= cells[0]; // book name is in 1st column

        if(author==='Mukesh')
            {
                console.log(`${book} \t  ${author}`);
                mukeshbooks.push(book);
            }
    }
    expect(mukeshbooks).toHaveLength(2);

    // calculate total price of all books

    let totalprice:number=0;  
    for(let row of allrows.slice(1)) // exclude header row
    {
        const cells=await row.locator('td').allInnerTexts();
        const price=parseInt(cells[3]); // price is in 4th column
        totalprice+=price;  
    }  
    console.log('Total price of all books:',totalprice);
    expect(totalprice).toBe(7100);
})