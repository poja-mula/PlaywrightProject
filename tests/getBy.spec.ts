import {test} from '@playwright/test'
test("getByMethods",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
//getByLabel()
await page.getByLabel("Name").fill("Pooja@gmail.com")
 //getByPalceHolder
 await page.getByPlaceholder("Enter Your Email").fill("Pooja@gmail.com")
//visible text
await page.getByText("Register").first().click()
// //ALtText
// await page.goto("https://demowebshop.tricentis.com/")
// await page.getByAltText("Tricentis Demo Web Shop").click()
await page.getByText("With ToolTip").click()
 //title

await page.getByTitle("Enter your Name").fill("pooja")
// //getBYRole
// //await page.getByRole("link",{name:})

})