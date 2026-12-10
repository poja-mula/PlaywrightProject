import {test,expect} from '@playwright/test'
import path from 'path';
import fs from 'fs'
test.only("download files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("My downloaded file")
    //change file name
    await page.locator("#fileName").fill("newfile.txt")
    let [downloadfile]= await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path()); //temporary path
    console.log(downloadfile.suggestedFilename())//filename suggested by the site (eg:newFile.txt)
    //how to chnage the file name
    let downloadedfolder = "C:/Users/pooja/OneDrive/Desktop/PLAYWRIGHT/downloadFiles"
    let filename = downloadfile.suggestedFilename()
    await downloadfile.saveAs(path.join(downloadedfolder,filename));

    //to read data inside the file 

    let filepath=path.join(downloadedfolder,filename)
    //fs is Node’s built-in file system module
    //uft-8tells it to return the content as normal text. 
    // Without it, you’d get raw bytes (a Buffer) instead of readable text.

    let data=fs.readFileSync(filepath,'utf-8')
    await expect(data).toContain("My downloaded file")
    
})




test("window handling",async({page})=>{
    await page.goto("https://demoqa.com/browser-windows")
    // Wait for the new page to open
const newPagePromise = page.waitForEvent('popup');

// Click on New Tab button
await page.locator('#tabButton').click();

// Get the newly opened page
const newPage = await newPagePromise;

// Wait for the page to load
await newPage.waitForLoadState();

// Verify heading
await expect(newPage.locator('#sampleHeading'))
    .toHaveText('This is a sample page');
})
