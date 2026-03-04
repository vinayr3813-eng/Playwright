import {test, expect, Locator} from '@playwright/test';


test('Locate Element by Alt Text', async ({page}) => {
    // Step 1: Navigate to the URL
    await page.goto('https://demo.nopcommerce.com/');

    // 1. page.get_by_alt_text() to locate an element, usually image, by its text alternative and identifies images based on al t atrribut

    // Locate the element using alt text
    const logo: Locator = page.getByAltText('nopCommerce demo store');
    // Verify the element is visible
    await expect(logo).toBeVisible();

    // 2. page.get_by_text() to locate by text content.
    // Locate the element using visible text
    // This locator is used to find non interactive elements like div, span, p etc.

    //const textElement: Locator = page.getByText('Welcome to our store');
    //await expect(textElement).toBeVisible();

    await expect(page.getByText('Welcome to our store')).toBeVisible();

    // 3. page.get_by_role() to locate by explicit and implicit accessibility attributes.
    //role locators include buttons, links, headings, checkboxes, radio buttons, text boxes, and more.
    // prefer for interactive elements like buttons, links, input fields, checkboxes, lists etc.

    await page.getByRole('link', {name: 'Register'}).click();
    await expect(page.getByRole('heading', {name: 'Register'})).toBeVisible();  //we can also use getByText here


    // 4. page.get_by_label() to locate a form control by associated label's text.
    // when to use: prefer for form fields like input, textarea, select etc.

    await page.getByLabel('First name:').fill('John');
    await page.getByLabel('Last name:').fill('Doe');
    await page.getByLabel('Email:').fill('adfczs.com');



    // 5page.get_by_placeholder() to locate an input by placeholder.
    // Best for input fields with placeholder text.

    await page.getByPlaceholder('Search store').fill('Apple MacBook Pro 13-inch');


    // 6. page.get_by_title() to locate an element by its title attribute.
    // when to use: when elements have a title attribute.

    await expect(page.getByTitle('nopCommerce demo store')).toHaveText('nopCommerce demo store');

    // 7. page.get_by_test_id() to locate an element based on its data-testid attribute (other attributes can be configured).
    // when to use: when elements have data-testid or custom test id attributes.

    await expect(page.getByTestId('newsletter-subscribe-button')).toHaveText('Subscribe');


    console.log('Test completed successfully');




});