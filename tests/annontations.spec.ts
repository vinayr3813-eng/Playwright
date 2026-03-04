import { test, expect } from "@playwright/test";

test("test1", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle("Google");
});

test.skip("test2", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle("Google");
});

// skip the test based on some condition
test("test3", async ({ page, browserName }) => {
  test.skip(browserName === "firefox", "this test skipped if browser is firefox");

  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle("Google");
});

test.fail("test4", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle("Google");
});

test.fixme("test5", async ({ page }) => {
  await page.goto("https://www.google.com/");
  // No Assertion
});

test("test4", async ({ page }) => {
  test.slow();   // triple the default timeout
  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle("Google");
});
