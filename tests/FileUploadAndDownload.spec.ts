import {expect, test} from '@playwright/test'
import path from 'path'
import fs from 'fs'
test("upload files",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//uploading single file
await page.locator('#singleFileInput').setInputFiles("C:/Users/pooja/OneDrive/Desktop/M80SamplePage.html")
await page.locator("//button[text()='Upload Single File']").click()
//await expect(page.locator('#singleFileInput')).toContainText("M80SamplePage.html")
await page.waitForTimeout(3000)
//multiple file
await page.locator('#multipleFilesInput').setInputFiles([
    "C:/Users/pooja/OneDrive/Desktop/M80SamplePage.html",
    "C:/Users/pooja/OneDrive/Desktop/M73_SampleWebpage.html"
])
await page.locator("//button[text()='Upload Multiple Files']").click();
//remove uploaded files
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator("//button[text()='Upload Multiple Files']").click();
await page.waitForTimeout(3000)

})

test.only("downdload files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("My downlded file")
    //chanfe the filename
    await page.locator("#fileName").fill("newfile.txt")
    let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename())//filename suggested by the site
    let downloadedfolder = "C:/Users/pooja/OneDrive/Desktop/PLAYWRIGHT/downloadFiles"
// Get the downloaded file name
let filename = downloadfile.suggestedFilename()
// Create the complete file path
let filepath = path.join(downloadedfolder, filename)
// Save the downloaded file
await downloadfile.saveAs(filepath)
// Read the downloaded file
let data = fs.readFileSync(filepath, 'utf-8')
// Verify the downloaded file content
await expect(data).toContain("My downlded file")
    
})