import {expect, test} from '@playwright/test'
test("Auto retrying Assertions",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")

//toHaveURL() --> only exact match --->not partial match
await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")

//toHaveTitle() --> only exact match --->not partial match
await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout:2000})

//toBeVisible()
let textfield = page.locator("[name='search']").first()
expect(textfield).toBeVisible()

//toHAveValue() -->Accepts an argument representing the expected value present in the input field 
await textfield.fill("mobiles")
await expect(textfield).toHaveValue("mobiles")

//toContainText() - it will check partial or substring visible text
await expect(page.locator("//a[text()='Wikipedia']")).toContainText("Wiki")

//tohaveText() - It will check exact visible text
await expect(page.locator("//a[text()='Wikipedia']")).toHaveText("Wikipedia")

//tohaveScreenshot -- checks whether the actual screenshot matches the expected screenshot
await expect(page).toHaveScreenshot("ss.png")
})

test("Non - retrying assertions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    //toBe()  --only exact match --> o partial match(case-sensitive,spaces also matter)
    // let title = await page.title()
    // expect(title).toBe("DemoApps | Qspiders | Text Box")

    let url = page.url()
    expect(url).toBe("https://demoapps.qspiders.com/ui?scenario=1")
    
    let text = await page.locator("//h1[text()='Register']").textContent()
    expect(text).toBe("Register")

    //toMatch() - partial  match using a regular expression  -->passes if "demoapps" appear anyehere in the url
    expect(url).toMatch("demoapps")

    //toContain() = Checks if the expected text is present in the actual text,it passes if "demoapps" appers anywhere in the url
    expect(url).toContain("demoapps")

    //toBeGreaterThan()- checks if the actual  number is greater than  expected number,passes if the number is greater than 10
    let links = await page.locator("a").count()
    expect(links).toBeGreaterThan(10)

     //toBeTruthy - checks if the actual value is truthy(not empty,false,0,null,or undefined)
     let status = "hii"
     expect(status).toBeTruthy()

     //toBeundefined
     let name = "pooja"
     expect(name).toBeUndefined();
    
})
test("Negating Assertions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    //the test passes only when the condition is false
    //.not.toHaveURL() - checks that the actual url does not match the expected url
    await expect(page).not.toHaveURL("https://demoapps")
    //.not.toBe()  --checks if the actual value is not equal to expected value
     let title = await page.title()
     expect(title).not.toBe("DemoApps | Qspiders | Text Box")
})

test("softassertions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await expect.soft(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1")
    let tf = page.getByPlaceholder("Enter your name",{exact:true})
    await expect.soft(tf).toBeVisible({timeout:5000}) 
})

test.only("example of custom assertion messages",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //Assertion with custom message with title
    await expect(page,'page title is incorrect.Expected title should be Example Domain').toHaveTitle("DemoApps | Qspiders | Text Box")
    //Assertion with custom message
    let tf = page.getByPlaceholder("Enter your name",{exact:true})
    await expect(tf,'username tf is not visible on webpage').toBeVisible({timeout:5000}) 
    //non retrying assertion with custom message
    let url = page.url()
    expect(url,'url does not match the expected value').toBe("https://example.com")
})