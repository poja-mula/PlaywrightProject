import {test} from '@playwright/test'
test("element controls",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
//fill
await page.locator("#name").fill("pooja")
//type
await page.locator("#email").type("poojamula12@gmail.com")
//click
page.locator("[type='submit']").click
await page.pause()
//clear
await page.locator("#name").clear()
//inner text
let text=page.locator("[type='submit']").innerText()
console.log(text)
})
