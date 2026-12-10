import {test,expect} from '@playwright/test'
test("wait for text",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
     await expect(page.getByText("Products")).toBeVisible()
    console.log("products heading is visible");  
})
test("wait for timeout",async({page})=>{
     await page.goto("https://www.amazon.in/")
    let tf= page.locator("input#twotabsearchtextbox")
    await tf.fill("shoes")
    //await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor()//waits for default time that is 30 sec
   await page.locator("[role='']",{hasText:" for woman"}).waitFor({timeout:3000})
    let a=await page.locator("[role='gridcell']").allTextContents()
    console.log(a)
})
test("wait for element state",async({page})=>{
     await page.goto("https://www.amazon.in/")
    let tf= page.locator("input#twotabsearchtextbox")
    await tf.fill("shoes")
    //visible state
  // await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'visible',timeout:3000})
   //hidden
  // await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'hidden',timeout:3000})
  //attached
 // await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'attached',timeout:3000})
   //detcahed
   await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'detached',timeout:3000})
    let a=await page.locator("[role='gridcell']").allTextContents()
    console.log(a)
})
test("wait for selector",async({page})=>{
     await page.goto("https://www.amazon.in/")
     await page.waitForSelector("input#twotabsearchtextbox",{state:'visible'})
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.locator("[role='gridcell']",{hasText:" for woman"}).waitFor({state:'visible',timeout:3000})
    let a=await page.locator("[role='gridcell']").allTextContents()
    console.log(a)
})
test("wait for navigation",async({page})=>{
    // await page.goto("https://www.amazon.in/")
    // await Promise.all([
    //      page.waitForNavigation(),
    //     page.click("#nav-cart-count")
    // ])

    // waitForURL()
     await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await page.waitForURL('**/inventory.html');

  console.log('Navigated to inventory page');

  await expect(page.locator('.title')).toHaveText('Products');
})

test("waitForLoadstate",async({page})=>{
   await page.goto("https://www.amazon.in/")
    page.click("#nav-cart-count")
   // load
    await page.waitForLoadState('load')
  //  documentloaded
  await page.waitForLoadState('domcontentloaded')
  //network idle
 await page.waitForLoadState('networkidle',{timeout:2000})
})

test("waitForEvent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
     page.fill("#writeArea","iam downloading the file")
    let [downloadfile]=await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log("file downloaded successfully"); 
})

test.only("waitForFunction",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForFunction(()=>{
        return document.readyState == 'complete'
    })
    await page.locator("input#twotabsearchtextbox").fill("shoes")
})




