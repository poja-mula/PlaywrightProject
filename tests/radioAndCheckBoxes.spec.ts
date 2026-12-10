import {expect, test} from '@playwright/test'
test("radiobuttons",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
   // await page.locator("[value='Upi']").click()
   await page.locator("[value='Upi']").check()
    await page.waitForTimeout(3000)
    //asserting
   expect( page.locator("[value='Upi']")).toBeChecked()
   //ischecked 
  console.log(await page.locator("[value='Upi']").isChecked());

   expect(await page.locator("[value='Upi']").isChecked()).toBeTruthy()

})
test.only("checkBoxes",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator("#domain_a").check()
     await page.waitForTimeout(2000)
     await page.locator("#domain_a").uncheck()
      await page.waitForTimeout(3000)

})