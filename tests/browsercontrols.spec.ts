//import {chromium, firefox, test} from '@playwright/test'
// test("browsercontrols",async({page})=>{
//     await page.goto("https://www.google.com/")

//     //fetch viewport size 
//     let size = await page.viewportSize()
//     console.log(size)

//     //set the view port size
//     await page.setViewportSize({width:1000,height:500})
//     let size1 = await page.viewportSize()
//     console.log(size1)

//     //fetch the title of the webpage
//     console.log(await page.title())

//     //fetch the url 
//     console.log(await page.url())
// })
// //fetch the cookies
// test.only("browsercontrol",async({browser})=>{
//    let context = await browser.newContext()
//    let page = await context.newPage()
//    console.log(context.cookies())
// })

// //chromium.launch
// test("instance",async()=>{
//    let browser= await chromium.launch()
//    let context = await browser.newContext()
//    let page = await context.newPage()
//    await page.goto("https://www.google.com/")

// //close the browser
//    browser.close();
// })

// //to take screenshot 
// test("ss",async({page,browser})=>{
//     await page.goto("https://www.google.com/")
//     await page.screenshot({path:"screenshot/ss.png"})
//     //to take multiple screenshots
//     let time = new Date().getTime()
//     await page.screenshot({path:`screenshot/-page-${time}.png`})

    
// })
// test.only('upload files',async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
// //!--------Apporach 1--------
//     // ! single file upload
//     // await page.locator("#singleFileInput").setInputFiles("C:/Users/Qsp/Documents/playwright/dropdown.pdf")
//     // await page.getByRole('button',{name:"Upload Single File",exact:true}).click()
//     // await expect(page.locator("#singleFileStatus")).toContainText("dropdown.pdf");

//     //!multiple file
//   //   await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/Qsp/Documents/playwright/dropdown.pdf",
//   //                                                            "C:/Users/Qsp/Documents/playwright/MouseAction.pdf"])
//   //   await page.getByRole('button',{name:"Upload Multiple Files",exact:true}).click()
//   //  await expect(page.locator('#multipleFilesStatus')).toHaveText(/dropdown\.pdf[\s\S]*MouseAction\.pdf/)
//    //!-------------------Approach2------------------------------
//  // ! single file upload
//     // await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../upload/demo.txt")])
//     // await page.getByRole('button',{name:"Upload Single File",exact:true}).click()
//     // await expect(page.locator("#singleFileStatus")).toContainText("demo.txt");

//      //!multiple file
//   // await page.locator('#multipleFilesInput').setInputFiles([path.join(__dirname,"../upload/demo.txt"),
//   //                                                         path.join(__dirname,"../upload/playwright.txt")])
//   // await page.getByRole('button',{name:"Upload Multiple Files",exact:true}).click()
//   // await expect(page.locator('#multipleFilesStatus')).toHaveText(/demo\.txt[\s\S]*playwright\.txt/)
//   // //remove the attached file
//    await page.locator('#multipleFilesInput').setInputFiles([])
//    await page.getByRole('button',{name:"Upload Multiple Files",exact:true}).click()
//    await expect(page.locator('#multipleFilesStatus')).toHaveText("No files selected.")
 
// })
// // import path from 'path';
// // import fs from 'fs';
// test.only("download file",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
//     await page.getByPlaceholder("Enter text here",{exact:true}).fill("my downloaded file")
//     //change the file name 
//     await page.locator('#fileName').fill("newfile.txt")
//     let [downloadfile]=await Promise.all([
//         page.waitForEvent("download"),
//         page.getByRole("button",{name:"Download",exact:true}).click()
//     ])
//   console.log(await downloadfile.path());        // temporary path 
//   console.log(downloadfile.suggestedFilename()); // file name suggested by the site (e.g. newfile.txt)

//   //how to change the the filename
//    let downloadedfolder="C:/Users/Qsp/Desktop/10-12batch/downloadedfiles"
//    let filename=downloadfile.suggestedFilename()
//       await downloadfile.saveAs(path.join(downloadedfolder,filename))
//   //   or 
//    //await downloadfile.saveAs(path.join(__dirname, "../downloadedfolder", filename))
 
// //to read data inside the file 

//     let filepath=path.join(downloadedfolder,filename)
//     //fs is Node’s built-in file system module
//     //uft-8tells it to return the content as normal text. 
//     // Without it, you’d get raw bytes (a Buffer) instead of readable text.

//     let data=fs.readFileSync(filepath,'utf-8')
//     await expect(data).toContain("my downloaded file")
    
// })

import {test} from "@playwright/test"
import excel from 'exceljs'
import path from "path"
test('writing data in excel', async () => {

    // Full path to the Excel file (DDT folder, one level above this file)
    const filePath = path.join(__dirname, '../ExcelTestData/SingleData.xlsx');

    // Create a new empty workbook object in memory
    const book = new excel.Workbook();

    // Load the existing Excel file into that workbook (async, so use await)
    await book.xlsx.readFile(filePath);

   // Try to get the sheet; it returns undefined if it doesn't exist
    let sheet = book.getWorksheet("Sheet4");

   // If the sheet was not found, create it
   if (!sheet) {
    sheet = book.addWorksheet("Sheet4");
   }

    // Write "Playwright" into row 1, column 1 (cell A1)
    sheet.getRow(1).getCell(1).value = 'Playwright';

    // Save all changes back to the same file (async, so use await).
    // Nothing is written to disk until this line runs.
    await book.xlsx.writeFile(filePath);
});

test.only("from application", async ({ page }) => {

    // Full path to the Excel file
   const filePath = path.join(__dirname, '../ExcelTestData/SingleData.xlsx');
    // Create an empty workbook in memory
    const book = new excel.Workbook();
    // Load the existing Excel file into the workbook
    await book.xlsx.readFile(filePath);
    // Get "Sheet6"; if it doesn't exist, create it
    let sheet = book.getWorksheet("Sheet");
    if (!sheet) {
        sheet = book.addWorksheet("Sheet");
    }
    // Open the Amazon India home page
    await page.goto("https://www.amazon.in/");
    // Type "books" into the search box so the suggestion dropdown appears
    await page.getByPlaceholder("Search Amazon.in", { exact: true }).fill("books");
    // Wait until the first suggestion is visible before reading the list
    await page.locator('//div[@class="s-suggestion-container"]').first().waitFor();
    // Read the text of ALL suggestions into an array of strings
    const alldata = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();
    // Loop through the suggestions; i is the position (0, 1, 2, ...)
    for (let i = 0; i < alldata.length; i++) {
        // Excel rows start at 1, so row = i + 1; column 1 = column A
        sheet.getRow(i + 1).getCell(1).value = alldata[i];
    }
    // Save the changes back to the Excel file
    // (nothing is written to disk until this line runs)
    await book.xlsx.writeFile(filePath);
});

