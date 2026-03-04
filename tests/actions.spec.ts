import{test, expect, Locator} from '@playwright/test';

test('Verify Action Methods Test', async({page})=>{
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    const textbox:Locator=page.locator('#name')

    await expect(textbox).toBeVisible();
    await expect(textbox).toBeEnabled();

    const maxlength: string | null  =await textbox.getAttribute('maxlength');
    expect(maxlength).toBe('15');

    await textbox.fill('Vinay R');

    // console.log('text content of name:', await textbox.textContent()); // returns null for input field

    const enteredtext:string=await textbox.inputValue();
    console.log('Input value of the name :', enteredtext);   // returns Input value of the name : Vinay R
    expect(enteredtext).toBe('Vinay R');

    await page.waitForTimeout(3000);

})

    // Radio button actions

test('Radio Buttons', async({page})=>{
    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    const Radiobutton:Locator=page.locator('#male')

    await expect(Radiobutton).toBeVisible();
    await expect(Radiobutton).toBeEnabled();
    expect(await Radiobutton.isChecked()).toBe(false);

    await Radiobutton.check();   // to select the radio button
    expect(await Radiobutton.isChecked()).toBe(true);
    await expect(Radiobutton).toBeChecked(); // to verify the radio button is checked


    await page.waitForTimeout(3000);

})

// Checkbox actions

test.only('Check box actions', async({page})=>{
    
    // Navigate to the URL
    await page.goto('https://testautomationpractice.blogspot.com/');  

    // 1. select specific checkbox by using get by label and assertion
    
    const specific_checkbox:Locator=page.getByLabel('Sunday');
    await specific_checkbox.check();
    await expect(specific_checkbox).toBeChecked();

    // 2. select all checkboxes and assertion each is checked

    const days:string[]=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    const checkboxes:Locator[]=days.map(index=>page.getByLabel(index));
    expect(checkboxes.length).toBe(7);

    //3. select all checkboxes using loop

    for(const checkbox of checkboxes)
        {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    await page.waitForTimeout(3000);

    //4. uncheck last 3 checkboxes using loop

    for(const checkbox of checkboxes.slice(-3))
        {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.waitForTimeout(3000);

    // 5. toggle checkboxes: if checked then uncheck else check
    for(const checkbox of checkboxes)
        {
            if(await checkbox.isChecked())
            {
                // only uncheck those which are checked
                await checkbox.uncheck();
                await expect(checkbox).not.toBeChecked();
            }
            else
                {
                    // only check those which are unchecked
                    await checkbox.check();
                    await expect(checkbox).toBeChecked();
                }
        }

    await page.waitForTimeout(3000);

    // 6. randomly check 3 checkboxes

    const indexes:number[]=[0,2,4,6];
    for(const i of indexes)
        {
            await checkboxes[i].check();    
            await expect(checkboxes[i]).toBeChecked();
        }

    await page.waitForTimeout(5000);

    // 7. select checkboxes based on label

    const weekname:string='Friday';

    for(const label of days)
    {
        if(label.toLowerCase()===weekname.toLowerCase())
            {
                const checkbox=page.getByLabel(label);
                await checkbox.check();
                await expect(checkbox).toBeChecked();
            }
    }

})