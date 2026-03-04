import {test, expect, Locator} from '@playwright/test';

test('XPath Axes Locators Test', async ({page}) => {
    // Navigate to the URL
    await page.goto('https://www.w3schools.com/html/html_tables.asp');  
    
    // 1. self: Selects the current node.

    const firstcell: Locator=page.locator("//td[text()='Germany']/self::td");
    await expect(firstcell).toHaveText('Germany');

    // 2. parent: Selects the parent of the current node.

    const parentrow: Locator=page.locator("//td[text()='Germany']/parent::tr");
    await expect(parentrow).toContainText('Maria Anders');
    console.log(await parentrow.textContent());

    // 3. child axis : Selects all children of the current node.

    const secondrow: Locator=page.locator('//table[@id="customers"]//tr[2]/child::td');
    expect(await secondrow.count()).toBe(3); // Germany, Maria Anders, Alfreds Futterkiste

    // 4. ancestor: Selects all ancestors (parent, grandparent, etc.) of the current node.

    const ancestortable: Locator=page.locator("//td[text()='Germany']/ancestor::table");
    await expect(ancestortable).toHaveAttribute('id','customers');

    // 5. descendant: Selects all descendants (children, grandchildren, etc.) of the current node.

    const desc: Locator=page.locator('//table[@id="customers"]/descendant::td');
    await expect(desc).toHaveCount(18); // There are total 18 td elements in the table

    // 6. following: Selects all nodes that come after the current node in the document.

    const followingnodes: Locator=page.locator("//td[normalize-space()='Germany']/following::td[1]");
    await expect(followingnodes).toHaveText('Centro comercial Moctezuma');

    //7. following-sibling: Selects all siblings after the current node.

    const followingsibling: Locator=page.locator("//td[normalize-space()='Germany']/following-sibling::td");
    await expect(followingsibling).toHaveCount(0); 

    const followingsiblings: Locator=page.locator("//td[normalize-space()='Maria Anders']/following-sibling::td");
    await expect(followingsiblings).toHaveCount(1); 


    // 8. preceding: Selects all nodes that come before the current node in the document.

    const precedingnodes: Locator=page.locator("//td[normalize-space()='Germany']/preceding::td[1]");
    await expect(precedingnodes).toHaveText('Maria Anders');

    //9. preceding-sibling: Selects all siblings before the current node.

    const precedingsibling: Locator=page.locator("//td[normalize-space()='Germany']/preceding-sibling::td");
    await expect(precedingsibling).toHaveCount(2); 

    await expect(precedingsibling.nth(0)).toHaveText('Alfreds Futterkiste');
    await expect(precedingsibling.nth(1)).toHaveText('Maria Anders');



});