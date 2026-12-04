import {expect,test} from "@playwright/test"
import path from "path"
test("uploadfile",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//----apporach-1
//single file
// await page.locator("#singleFileInput").setInputFiles("C:/Users/Qsp/Documents/playwright/Assertion.pdf")
// await page.locator("//button[text()='Upload Single File']").click()

//multiple file 
// await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Qsp/Documents/playwright/BrowserControlMethods.pdf",
//             "C:/Users/Qsp/Documents/playwright/BuiltInLocator.pdf"])
// await page.locator("//button[text()='Upload Multiple Files']").click()
// await expect(page.locator("#multipleFilesStatus")).toHaveText(/BrowserControlMethods\.
// pdf[\s\S]*BuiltInLocator\.pdf/)

//----apporach-2
//single file
// await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../uploadfile/demo.txt")])
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("demo.txt")

//multiple file 
await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../uploadfile/demo.txt"),
       path.join(__dirname,"../uploadfile/playwright.txt")])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText(/demo\.txt[\s\S]*playwright\.txt/)

//remove the attached file 
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")
})