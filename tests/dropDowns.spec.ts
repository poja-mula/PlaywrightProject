import {test} from '@playwright/test'
test("standard dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.waitForTimeout(2000)
    //Selecting by Value 
    await page.locator("#country_code").selectOption({value:'+92'})
    await page.waitForTimeout(3000)
    //Selecting by label
    await page.locator("#country_code").selectOption({label:"+44"})
    await page.waitForTimeout(3000)
    //select by index value
    await page.locator("#country_code").selectOption({index:0})
    await page.waitForTimeout(3000)
    //To fetch the options
    let options=await page.locator("#country_code").allTextContents()
    console.log(options);
    //To fetch selected option
    let selectedVAlue = await page.locator("#country_code").inputValue()
    console.log(selectedVAlue);
    //To fetch the visible text
    let selectedText = await page.locator("#country_code").textContent()
    console.log(selectedText)
})

test("MultiSelectDropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.waitForTimeout(3000)
    //Selecting by value
    await page.locator("#select-multiple-native").selectOption([
        {value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"},
        {value:"Mens Casual Premium Slim Fit T-Shirts "},
        {value:"Mens Cotton Jacket"}])
    await page.waitForTimeout(3000)
    //Select by label
    await page.locator("#select-multiple-native").selectOption([
        {label:"John Hardy Women's L..."},
        {label:"Solid Gold Petite Mi..."},
        {label:"White Gold Plated Pr..."}
    ])
      await page.waitForTimeout(3000)

      //deselect the options
      await page.locator("#select-multiple-native").selectOption(["Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops","Mens Casual Premium Slim Fit T-Shirts "])
       await page.locator("#select-multiple-native").selectOption(["Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"])
       await page.waitForTimeout(3000)

       //deselect all
       await page.locator("#select-multiple-native").selectOption([])
       await page.waitForTimeout(3000)
})
test("custom dropdown",async({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#selectOne").click()
    await page.getByText("Mr.",{exact:true}).click()
    await page.waitForTimeout(3000)
})

test.only("autoSuggestions",async({page})=>{
    await page.goto("https://www.google.com/")
    await page.locator("[name='q']").fill("bang")
    let suggestions=await page.locator("[role='option']").all()
    for(let suggestion of suggestions){
        let text = await suggestion.textContent()
        if(text?.includes("Bengaluru — City in Karnataka")){
            await suggestion.click()
        }
    }
    await page.waitForTimeout(3000)
})