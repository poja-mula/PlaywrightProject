import {test} from '@playwright/test'
test("keyboardActions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //using keyboard.type()
    // await page.locator("#name").click()
    // await page.keyboard.type("pooja")
    // await page.waitForTimeout(3000)

    //using with locator
    // await page.locator("#name").type("hello")
    // await page.waitForTimeout(3000)

    //insertText()
    // await page.locator("#name").click()
    // await page.keyboard.insertText("pooja")
    // await page.waitForTimeout(2000)
    //press()---It presses the key as well as releases the key
    // await page.keyboard.press("Tab")
    // await page.keyboard.type("pooja@gmail.com")
    // await page.waitForTimeout(2000)
    // await page.keyboard.press("Control+A")
    // await page.waitForTimeout(2000)
    // await page.keyboard.press("Control+c")
    // await page.keyboard.press("Tab")
    // await page.keyboard.press("Control+v")
    // await page.waitForTimeout(2000)
    // await page.locator("#name").press('Space')
    // await page.keyboard.type("M")

    //using down() and up()

    await page.locator("#name").click()
    await page.keyboard.type("Hello")
    await page.waitForTimeout(3000)
    await page.keyboard.down("Space")
    await page.keyboard.up("Space")
     await page.keyboard.down("W")
     await page.keyboard.up("W")
     await page.waitForTimeout(3000)
})

test.only("keyboard scrolling",async({page})=>{
    await page.goto("https://www.amazon.in/")
     await page.waitForTimeout(3000)
     await page.keyboard.press("ArrowDown")
      await page.waitForTimeout(3000)
      await page.keyboard.press("ArrowUp")
     await page.waitForTimeout(3000)
    //scrolling down
     for(let i = 1;i<=15;i++){
       await page.keyboard.press("ArrowDown") 
     }
     //scrolling up
     for(let j = 1;j<=15;j++){
       await page.keyboard.press("ArrowUp") 
     }

     await page.waitForTimeout(3000)
})