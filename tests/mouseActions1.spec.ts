import {test} from '@playwright/test'
test("click ACtions",async({page})=>{
  //  await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    //left click using mouse.click()
    // let box=(await page.locator("#btn").boundingBox())!
    // await page.mouse.click(box.x,box.y)
    // await page.waitForTimeout(2000)
    //using locator.click()
    // await page.locator("#btn").click()
    // await page.waitForTimeout(2000)

    //right click
    // await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    // await page.locator("#btn_a").click({button:'right'})
    //  await page.waitForTimeout(2000)

     //double click()

    // page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
     //using locator.dbclick()
    // await page.locator("#btn_a").dblclick()
    //using locator.click()
    // await page.locator("#btn_a").click({clickCount:2})
    //   await page.waitForTimeout(2000)

    //performing action on disabled button
    // await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
    // await page.locator("#submit").click({force:true})
    // await page.waitForTimeout(3000)

    //click and hold
   await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
   await page.locator("#circle").hover()
   await page.mouse.down()
   await page.waitForTimeout(2000)
   await page.mouse.up()
   await page.waitForTimeout(2000)
})

test("drag and drop",async({page})=>{
    //using dragTO()
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
   let source= page.locator("//div[text()='Mobile Charger']")
   let target = page.locator("//div[text()='Mobile Accessories']/parent::div")
   await page.waitForTimeout(3000)
   await source.dragTo(target)
   await page.waitForTimeout(3000)

   //without using dragTO()
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
     await page.locator("//div[text()='Mobile Charger']").hover()
     await page.mouse.down()
    await page.waitForTimeout(3000)
     await  page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
      await page.mouse.up()
      await page.waitForTimeout(3000)

      //using coordinates
      await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
      await page.locator("//div[text()='Drag Me']").hover()
      await page.mouse.down()
      await page.mouse.move(200,300)
      await page.mouse.up()
      await page.waitForTimeout(3000)

})

test.only("scrolling",async({page})=>{
    await page.goto("https://doodles.google/")
   // await page.waitForTimeout(5000)
    // await page.mouse.wheel(0,2000)
    // await page.waitForTimeout(2000)
    // await page.mouse.wheel(0,2000)

    //to scroll to an element
    await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

})