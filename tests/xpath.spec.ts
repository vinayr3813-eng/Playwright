import {test, expect, Locator} from '@playwright/test';

test('XPath Element Location Test', async ({page}) => {
    // Navigate to the URL
    await page.goto('https://demowebshop.tricentis.com/');   
    
    // 1.  Absolute xpath
    //const logo: Locator = page.locator('/html/body/div[4]/div[1]/div[1]/div[1]/a/img');
    //await expect(logo).toBeVisible();

    // 2. Relative xpath
    const searchBox: Locator = page.locator('//img[@alt="Tricentis Demo Web Shop"]');
    await expect(searchBox).toBeVisible();

    // 3. contains
    const products: Locator = page.locator("//h2//a[contains(@href,'computer')]");
    const productCount = await products.count();
    console.log(`Number of products containing 'computer' in href: ${productCount}`);
    expect(productCount).toBeGreaterThan(0);

    // console.log(await products.textContent())  //Error:strict mode violation

    console.log("first product name:", await products.first().textContent());
    console.log("second product name:", await products.last().textContent());
    console.log("nth product name:", await products.nth(2).textContent());

    let productTitles:string[] = await products.allTextContents();

    for(let pt of productTitles){
        console.log("Product Title:", pt);
    }

    // 4. starts-with
    const buildproducts: Locator = page.locator("//h2//a[starts-with(@href,'/build')]");
    const count:number = await buildproducts.count();
    expect(count).toBeGreaterThan(0);


    // 5. text() or .

    const reglink: Locator = page.locator("//a[text()='Register']")
    await expect(reglink).toBeVisible();

    // 6. last()

    const lastProduct: Locator = page.locator("//div[@class='column follow-us']//ul[last()]");
    await expect(lastProduct).toBeVisible();
    console.log("Last product text:", await lastProduct.textContent());

    //7. position()
    const positionProduct: Locator = page.locator("//div[@class='column follow-us']//li[position()=3]");
    await expect(positionProduct).toBeVisible();
    console.log("position product text:", await positionProduct.textContent());

});



