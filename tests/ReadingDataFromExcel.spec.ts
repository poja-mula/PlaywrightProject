import {test,expect} from '@playwright/test'
import excel from 'exceljs'
import path from 'path'

// test("raed single data",async({})=>{
//     let book = new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/TestData.xlsx"))
//     let sheet = book.getWorksheet("Sheet1")

//     let data1 = sheet!.getRow(2).getCell(1).toString()
//     console.log(data1);

//     let data2 = sheet!.getRow(2).getCell(2).toString()
//     console.log(data2);

//     let data3 = sheet!.getRow(2).getCell(3).toString()
//     console.log(data3);
    
// })

test("Login with single data from excel",async({page})=>{
    //1.read the excel file
     let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/SingleData.xlsx"))
    let sheet = book.getWorksheet("Sheet1")

    //2.store the cell values in variable
    let url = sheet!.getRow(2).getCell(1).toString()
    let username = sheet!.getRow(2).getCell(2).toString()
    let password = sheet!.getRow(2).getCell(3).toString()

    //3.use the variables in the application
    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()

     //4.verify  the login worked
     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
 })

// test.describe("print multiple data from excel",()=>{
//     let totalRows = 3 //number of data rows in excel(rows 2,3,4)
//     for(let row = 2;row<=totalRows+1;row++){
//         test(`print Excel row ${row}`,async()=>{
//             //open excel file
//             let book = new excel.Workbook()
//             await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/MultipleData.xlsx"))
//               let sheet = book.getWorksheet("MultipleData")

//               //read this row,coloumn by coloum

//               for(let coloumn = 1;coloumn<= sheet!.actualColumnCount;coloumn++){
//                 let data = sheet!.getRow(row).getCell(coloumn).toString()
//                 console.log(data);
                
//               }
//         })
//     }
// })

// test.describe("Login with multiple data with excel",()=>{
//     let totalRows = 3 //number of data rows in excel(rows 2,3,4)
//     for(let row = 2;row<=totalRows+1;row++){
//         test(`Login with Excel row ${row}`,async({page})=>{
//             //open excel file
//             let book = new excel.Workbook()
//             await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/MultipleData.xlsx"))
//               let sheet = book.getWorksheet("MultipleData")

//               //read this row
//             let url = sheet!.getRow(row).getCell(1).toString()
//             let username = sheet!.getRow(row).getCell(2).toString()
//             let password = sheet!.getRow(row).getCell(3).toString()

//             //enter the data in the application
//             await  page.goto(url)
//             await page.locator("#user-name").fill(username)
//             await page.locator("#password").fill(password)
//             await page.locator("#login-button").click()
              
//             //verify
//             await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
//         })
//     }
// })

test.describe("Login with multiple data with excel",()=>{
let totalRows = 3 // number of data rows in excel (rows 2,3,4)
for (let row =2; row<=totalRows+1;row++){
test(`Login with excel row ${row}`, async({page})=>{
    // open excel file
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/MultipleData.xlsx"))
    let sheet = book.getWorksheet("MultipleData")
    // read this row
    let url = sheet!.getRow(row).getCell(1).toString()
    let username = sheet!.getRow(row).getCell(2).toString()
    let password = sheet!.getRow(row).getCell(3).toString()
    // enter the data in the application
    await page.goto(url)
    await page.locator("[name='username']").fill(username)
    await page.locator("[name='password']").fill(password)
    await page.locator("[type='submit']").click()
    // verify
   await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
})
}
}) 