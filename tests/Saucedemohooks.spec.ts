import {test,expect} from '@playwright/test'
test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button")
})
test.afterEach(async({page})=>{
    await page.click("#react-burger-menu-btn")
    await page.click("#logout_sidebar_link")
})

//-----Test case1----
test('TC01:complete chcekout and thankyou message',async({page})=>{
 //Login
 await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
 //Add product to cart
 await page.click("#add-to-cart-sauce-labs-backpack")
 //Go to cart
 await page.click("[class='shopping_cart_link']")
 //proceed checkout
 await page.click("#checkout")

 //fill Shipping details
 await page.fill("#first-name","John")
 await page.fill("#last-name","Doe")
 await page.fill("#postal-code","12345")
 await page.click("#continue")
 //Click finish
 await page.click("#finish")

 //Assert "Thnk you order"
 await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
})

test("Add the lowest priced product to the cart",async({page})=>{
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    await page.selectOption('.product_sort_container','lohi')

    let firstproduct = page.locator(".inventory_item").first()
    await firstproduct.locator('button',{hasText:'Add to cart'}).click()

    //verify it was actually added
    await expect(page.locator(".shopping_cart_link")).toHaveText('1')
})