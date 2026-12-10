import {test} from '@playwright/test'
test("keyboard Actions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //using fill()
   // await page.locator("#name").fill("pooja")
    //using type with locator
   // await page.locator("#email").type("pooja")
    //using type with keyborad
   // await page.locator("#password").click()
   // await page.keyboard.type("pooja123")
    //insertText
     await page.locator("#name").click()
     await page.keyboard.insertText('pooja')
     await page.waitForTimeout(2000)
     //using down() and up()
     await page.keyboard.down("Space")
     await page.keyboard.up("Space")
     await page.keyboard.down("M")
     await page.keyboard.up("M")
     //press() -->It presses the key as well as releases the key 
     await page.keyboard.press('Tab')
     await page.keyboard.type("poojamula@gmail.com")
     await page.keyboard.press("Control+A")
     await page.keyboard.press("Control+c")
     await page.keyboard.press('Tab')
     await page.keyboard.press("Control+v")
     await page.waitForTimeout(2000)
})
test.only("Keyboard scrolling",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(2000)
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(2000)
     await page.keyboard.press('ArrowUp')
     await page.waitForTimeout(2000)

     for(let i = 1 ; i <=11 ; i++){
        await page.keyboard.press('ArrowDown')
     }
    for(let j = 1 ; j <=11 ; j++){
        await page.keyboard.press('ArrowUp')
     }
})