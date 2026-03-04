import { test, expect, Locator } from "@playwright/test";

test("Autowaiting and forcing", async ({ page }) => {
  
  test.setTimeout(50000)   //50 sec locally set for this test
  //   test.slow();     //90 sec
  await page.goto("https://demowebshop.tricentis.com/");

  // Assertions - Auto wait works
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
  await expect(page.locator("text=Welcome to our store")).toBeVisible();

  // Assertions - Time out

//   await expect(page).toHaveURL("https://demowebshop.tricentis.com/", {timeout:10000});
//   await expect(page.locator("text=Welcome to our store")).toBeVisible({timeout:10000});

  // Actions - Auto wait works
  await page.locator("#small-searchterms").fill("Laptop"); // search box - Force action
  await page.locator(".button-1.search-box-button").click(); // clicking on search button - Force action
});
