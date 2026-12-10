import {test} from '@playwright/test'
//test("mouse click Actions",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
//     //left click
//     //using mouse.click()
//     let box = (await page.locator("#btn").boundingBox())!
//     await page.mouse.click(box.x,box.y,)
//     //using locator.click()
//     await page.locator("#btn").click({button:'left'})

//     //right click
//    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
//    let box1 = (await page.locator("#btn").boundingBox())!
//     await page.mouse.click(box.x,box.y,{button:'right'})
//     //using locator
//      await page.locator("#btn").click({button:'left'})

     //double click
      //await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    //  let box2 = (await page.locator("#btn_a").boundingBox())!
    // await page.mouse.click(box2.x+box2.width/2,box2.y+box2.height/2,{clickCount:2})
    // await page.waitForTimeout(3000)

    //   //using mouse.dbclick()
    //    let box2 = (await page.locator("#btn_a").boundingBox())!
    // await page.mouse.dblclick(box2.x+box2.width/2,box2.y+box2.height/2)
    // await page.waitForTimeout(3000)
      
    //  //using locator
    //   await page.locator("#btn_a").click({clickCount:2})
   // await page.locator("#btn_a").dblclick()

//    //action on disabled element
//    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
//    await page.locator("#submit").click({force:true})
//     await page.waitForTimeout(2000)

//     test("click and hold",async({page})=>{
//            //click and hold 
//    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
//    await page.locator("#circle").hover()
//    await page.mouse.down()
//    await page.waitForTimeout(2000)
//    await page.mouse.up()
//    await page.waitForTimeout(2000)
//     })

   // test("drag and drop",async({page})=>{
       // //drag and drop  using drag()
        //await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
        // let source = page.locator("//div[text()='Mobile Charger']")
        // let target = page.locator("//div[text()='Mobile Accessories']/parent::div")
        // await page.waitForTimeout(2000)
        // await source.dragTo(target)
        // await page.waitForTimeout(2000)

       // //without using dragTo 
        // await page.locator("//div[text()='Mobile Charger']").hover()
        // await page.mouse.down()
        // await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
        // await page.mouse.up()
        // await page.waitForTimeout(2000)

       // //drag and drop by offset
        // await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
        // await page.locator("//div[text()='Drag Me']").hover()
        // await page.mouse.down()
        // await page.mouse.move(200,500)
        // await page.mouse.up()
        // await page.waitForTimeout(2000)

       // //drag and drop by taking ele location
        // await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
        // await page.locator("//div[text()='Mobile Charger']").hover()
        // await page.mouse.down()
        // await page.waitForTimeout(2000)
        // let box = (await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox())!
        // await page.mouse.move(box.x,box.y)
        // await page.mouse.up()
        // await page.waitForTimeout(2000)

       // })

        test("scrolling",async({page})=>{
        //scroll by coordinates
        await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
        await page.waitForTimeout(2000)
        await page.mouse.wheel(0,1000)
        await page.waitForTimeout(2000)
        await page.mouse.wheel(0,-1000)

        //to scroll to an element
        await page.goto("https://doodles.google/")
             await page.waitForTimeout(2000)
        await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
             await page.waitForTimeout(2000)
       })


   
      
    


   
