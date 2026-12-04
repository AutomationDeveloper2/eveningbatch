import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("read single data",async()=>{
 let book =new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("singledata")
let Url=  sheet!.getRow(2).getCell(1).toString()
let Username=  sheet!.getRow(2).getCell(2).toString()
let Password=  sheet!.getRow(2).getCell(3).toString()
console.log(Url)
console.log(Username)
console.log(Password)
})

test("read single data2",async({page})=>{
 let book =new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("singledata")
let Url=  sheet!.getRow(2).getCell(1).toString()
let Username=  sheet!.getRow(2).getCell(2).toString()
let Password=  sheet!.getRow(2).getCell(3).toString()
await page.goto(Url)
await page.locator("#user-name").fill(Username)
await page.locator("#password").fill(Password)
await page.locator("#login-button").click()
})

test.describe(" mutiple data from execl",async()=>{
    const rowcount=4
    for(let row=2;row<=rowcount;row++)
    {     
 test(`login with mutiple data ${row}`,async({page})=>{
 let book =new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("mutipledata")
let Url=  sheet!.getRow(row).getCell(1).toString()
let Username=  sheet!.getRow(row).getCell(2).toString()
let Password=  sheet!.getRow(row).getCell(3).toString()
await page.goto(Url)
await page.locator("#user-name").fill(Username)
await page.locator("#password").fill(Password)
await page.locator("#login-button").click()
  
}) 
    }
})

test("read single data3",async({page})=>{
 let book =new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
 let sheet=book.getWorksheet("singledata")
let Url=  sheet!.getRow(2).getCell(1).toString()
let Username=  sheet!.getRow(2).getCell(2).toString()
let Password=  sheet!.getRow(2).getCell(3).toString()
await page.goto(Url)
await page.locator("#user-name").fill(Username)
await page.locator("#password").fill(Password)
await page.locator("#login-button").click()
})



