import { test, expect } from "@playwright/test";

test("Autowaiting and forcing", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // Assertions - Auto wait works
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  await expect(page.locator("text=Welcome to our store")).toBeVisible();

  // Actions - Auto wait works
  await page.locator("#small-searchterms").fill("Laptop"); // search box - Force action
  await page.locator(".button-1.search-box-button").click(); // clicking on search button - Force action

  await page.waitForTimeout(5000);

});


test.only("Hard and soft assertion", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // Hard assertions
  /*
  await expect(page).toHaveTitle("Demo Web Shop2"); // failed
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

  const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
  await expect(logo).toBeVisible();
  */

  // Soft assertions
  await expect.soft(page).toHaveTitle("Demo Web Shop2"); // failed
  await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");

  const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
  await expect.soft(logo).toBeVisible();

  await page.waitForTimeout(5000);
});
