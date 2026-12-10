import {test,expect} from '@playwright/test'
test("HAndling window",async({page})=>{
await page.goto("https://demoqa.com/browser-windows")
//wait for page to open
let newPagePromise = page.waitForEvent('popup')
//click on new tab button
await page.locator("#tabButton").click()
//get the newly opened page
let newPage = await newPagePromise;
//wait for the apge to load
await newPage.waitForLoadState()
//verify heading
await expect(newPage.locator("#sampleHeading")).toHaveText("This is a sample page")
})
test.only("Multiple windows",async({page,context})=>{
await page.goto("https://demoqa.com/browser-windows")
let windowPromise = context.waitForEvent('page')
//Click on new window
await page.locator("#windowButton").click()
let windowpage = await windowPromise;
let tabpromise = context.waitForEvent('page')
//click on tab
await page.locator("#tabButton").click()
let tabpage = await tabpromise;
//wait for pages to load
await windowpage.waitForLoadState()
await tabpage.waitForLoadState()
//get all opened pages
let allpages = context.pages()
console.log('total opened window:',allpages.length);
//verify first new window
await expect(windowpage.locator("#sampleHeading")).toHaveText("This is a sample page")
//verify second new tab
await expect(tabpage.locator("#sampleHeading")).toHaveText("This is a sample page")
//switch to first new window
await windowpage.bringToFront()
//switch to second new tab
await tabpage.bringToFront()
})
