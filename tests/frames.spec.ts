/*
An iframe (short for “inline frame”) is an HTML element that allows you to embed another HTML document within the current document.
Iframes are commonly used to embed external content such as videos, maps, or other web pages (as seen here) into a web page.
*/

import { test, expect } from "@playwright/test";

test("frames demo", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // total number of frames present on the page
  const frames = page.frames();
  console.log("Number of frames:", frames.length);

// ==== Approach 1: using page.frame() ====

const frame = page.frame({
  url: "https://ui.vision/demo/webtest/frames/frame_1.html",
});

if (frame) {
  await frame.locator("[name='mytext1']").fill("Hello");
  // await frame.fill("[name='mytext1']", "Hello");
} 
else
{
  console.log("Frame is not available");
}


// Approach 2

// const inputbox:page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
// await inputbox.fill("vinay");

await page.waitForTimeout(5000);


});


test.only("inner/child frames demo", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  const frame3 = page.frame({
    url: "https://ui.vision/demo/webtest/frames/frame_3.html",
  });

  if (frame3) {
    await frame3.locator("[name='mytext3']").fill("Welcome");

    const childFrames = frame3.childFrames();
    console.log("Child frames inside the Frame 3:", childFrames.length);
    const radio=childFrames[0].getByLabel("I am a human");
    await radio.check();      //select radio button
    await expect (radio).toBeChecked();        //Assertion
  } 
  else
     {
        console.log("Frame 3 is not found.");
    }

  await page.waitForTimeout(5000);
});

