import {test} from '@playwright/test'

//for all test blocks
test.use({actionTimeout:5000})

test("autowait",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("[id='na']").fill("student")//we get timeout error for 30 sec

    //particular test block
    //page.setDefaultTimeout(20000)  
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("[id='na']").fill("student")
    //particular method
    await page.locator("[type='submit']").click({timeout:1000})
})
test("autowait1",async({page})=>{
    //page.setDefaultTimeout(20000)
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("[id='na']").fill("student")
    await page.locator("[type='submit']").click({timeout:1000})
})


