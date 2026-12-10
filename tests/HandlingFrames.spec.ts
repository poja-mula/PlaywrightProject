import{expect, test} from '@playwright/test'
test("single frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    await page.locator("[name='mytext1']").fill("hello")
    //aproach 1
    // let frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    //  await frame1!.locator("[name='mytext1']").fill("hello")

    //approach 2
    let frame2 = page.frameLocator("[src='frame_2.html']")
    await frame2!.locator("[name='mytext2']").fill("pooja")
    await page.waitForTimeout(3000)

    //approach 3 
    let frame1 = page.locator("[src='frame_1.html']").contentFrame()
     await frame1!.locator("[name='mytext1']").fill("hello")
       await page.waitForTimeout(3000)
})
test("nested frames",async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/")
  let parentframe = page.frameLocator("//frame[@src='frame_3.html']")
  let innerframe = parentframe.frameLocator("//iframe")
  let radiobutton = innerframe.locator("(//div[@class='AB7Lab Id5V1'])[2]")
  await radiobutton.check();
  await page.waitForTimeout(3000);
  await expect(radiobutton).toBeChecked()
})
test("frame app1",async({page})=>{
  await page.goto("https://demo.automationtesting.in/Frames.html")
  let frame = page.frame({url:'https://demo.automationtesting.in/SingleFrame.html'})
  await frame!.locator("//input[@type='text']").first().fill("hello")
  await page.waitForTimeout(3000)

})
test.only("nestedframe",async({page})=>{
  await page.goto("https://demo.automationtesting.in/Frames.html")
  await page.locator("//a[text()='Iframe with in an Iframe']").click()
  let pf = page.frameLocator("[src='MultipleFrames.html']")
  let inf = pf.frameLocator("[src='SingleFrame.html']").last()
  let tf = inf.locator("input[type='text']").last()
 await tf.fill("hello")
 await page.waitForTimeout(3000);

})