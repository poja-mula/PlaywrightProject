import {test} from '@playwright/test'
import LoginPage from '../Pages/LoginPage'
import data from '../TestData/LoginTestData.json'
test("LoginTestCase+POM",async({page})=>{
    //creating object of pom class
    let loginPage = new LoginPage(page)
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await loginPage.username.fill("student")
    await page.waitForTimeout(2000)
    await loginPage.password.fill("password123")
     await page.waitForTimeout(2000)
    await loginPage.loginButton.click();
     await page.waitForTimeout(2000)

})

test("Logintest+pomMethod",async({page})=>{
    //craeting object of pom class
    let loginpage = new LoginPage(page)
     await loginpage.loginMethod(
        "https://practicetestautomation.com/practice-test-login/",
        "student",
        "Password123")
})
test("Pom+ddt login",async({page})=>{
    //craeting object of pom class
    let loginpage = new  LoginPage(page)
    let url = data.url
    let username = data.username
    let password = data.password
    await page.goto(url)
    await loginpage.username.fill(username)
    await loginpage.password.fill(password)
    await loginpage.loginButton.click()
})
test.only("LoginTestCase+ddt+PomMethos",async({page})=>{
    //creating object on Pom class
    let loginpage = new LoginPage(page)
    let url = data.url;
    let username = data.username;
    let password = data.password;
    await loginpage.loginMethod(url,username,password)
})