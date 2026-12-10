import {test} from '@playwright/test'
test("hardecodedwaits",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.waitForTimeout(2000)
    await page.locator("#name").fill("pooja")
    await page.waitForTimeout(2000)
    await page.locator("#email").fill("pooja@gmail.com")
    await page.waitForTimeout(2000)
    await page.locator("#password").fill("pooja123")
    await page.waitForTimeout(2000)
    await page.locator("[type='submit']").click()
})

test.only("autosugg",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForTimeout(2000)
    let a=await page.locator("[role='gridcell']").allTextContents()
    console.log(a)
})