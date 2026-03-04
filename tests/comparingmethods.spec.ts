import{test,expect,Locator} from '@playwright/test';

test('comparing methods', async({page})=>{    
    // Navigate to the URL
    await page.goto('https://demowebshop.tricentis.com/');

    const products:Locator=page.locator('.product-title');

    // inner text() vs textContent()

    // console.log(await products.nth(1).innerText()); // gets visible text    
    // console.log(await products.nth(1).textContent()); // gets complete text including hidden text
/*
    const count=await products.count();
    for(let i=0;i<count;i++)
        {
            // const productname:string=await products.nth(i).innerText(); //extracts plain text eliminating hidden spaces and hidden text
            // console.log(productname);

            // const productname:string | null=await products.nth(i).textContent();  // extracts complete text including hidden text and spaces
            // console.log(productname);

            const productname:string | null=await products.nth(i).textContent();
            console.log(productname?.trim()); // removes leading and trailing spaces

        }


*/
    // all inner text() vs all textContent()

    console.log('** comaparing all innerText vs all textContent **');

    // const producrtnames:string[]=await products.allInnerTexts(); // array of strings
    // console.log('using all innerTexts():',producrtnames);

    // const productnames2:string[] =await products.allTextContents(); // array of strings
    // console.log('using all textContents():',productnames2);

    // const trimmednames:string[]=productnames2.map(text=>text.trim());
    // console.log('trimmed names:',trimmednames);


    // all()   convert locator to locator array
    // returns array of locators

    const productlocator:Locator[]=await products.all();
    console.log(productlocator);

    //console.log(await productlocator[1].innerText());

    // for of loop

    for(const locator of productlocator)
        {
            console.log(await locator.innerText());
        }   

    // for in loop   ----indirect approach 
    
    for(const index in productlocator)
        {
            console.log(await productlocator[index].innerText());
        }


})