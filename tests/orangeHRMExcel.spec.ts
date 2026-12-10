import {test} from '@playwright/test'
import excel from 'exceljs'
import path from 'path'

test("reading single data",async({})=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../ExcelTestData/OHRMTestData.xlsx"))
    let sheet = book.getWorksheet("SingleData")

    let data1 = sheet!.getRow(2).getCell(1).toString()
    console.log(data1);

    let data2 = sheet!.getRow(2).getCell(2).toString()
    console.log(data2);

    let data3 = sheet!.getRow(2).getCell(3).toString()
    console.log(data3);

})

