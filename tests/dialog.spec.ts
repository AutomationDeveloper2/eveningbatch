import {expect, test} from "@playwright/test"
test("dialog",async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
page.on("dialog",async(dialog)=>{
    console.log(dialog.type())//return type of popup
    console.log(dialog.message())//return message from popup 
    if(dialog. type()==="alert"){
       await dialog.accept()
       expect(dialog.message()).toContain("I am an alert box!")
    }
    else if(dialog.type()==="confirm"){
         await dialog.accept()
         expect(dialog.message()).toContain("Press a button!")
    }
    else if(dialog.type()==="prompt"){
        expect(dialog.message()).toContain("Please enter your name:")
        expect(dialog.defaultValue()).toContain("Harry Potter")
        await dialog.accept("amruta")
    }
})
 //simple alert 
 await page.locator("#alertBtn").click()
//confirmation 
await page.locator("#confirmBtn").click()
expect(page.locator("#demo")).toHaveText("You pressed OK!")
 //prompt 
await page.locator("#promptBtn").click()
expect(page.locator("#demo")).toHaveText("Hello amruta! How are you today?")
})
test.only("dialog1",async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
page.once("dialog",async(dialog)=>{
    console.log(dialog.type())//return type of popup
    console.log(dialog.message())//return message from popup 
    if(dialog. type()==="alert"){
       await dialog.accept()
       expect(dialog.message()).toContain("I am an alert box!") }
    else if(dialog.type()==="confirm"){
         await dialog.accept()
         expect(dialog.message()).toContain("Press a button!") }
    else if(dialog.type()==="prompt"){
        expect(dialog.message()).toContain("Please enter your name:")
        expect(dialog.defaultValue()).toContain("Harry Potter")
        await dialog.accept("amruta")}
})
 //simple alert 
 await page.locator("#alertBtn").click()
//confirmation 
await page.locator("#confirmBtn").click()
expect(page.locator("#demo")).toHaveText("You pressed Cancel!")
await page.waitForTimeout(5000)
 //prompt 
await page.locator("#promptBtn").click()
expect(page.locator("#demo")).toHaveText("User cancelled the prompt.")
await page.waitForTimeout(5000)
})