import {test,expect, Locator} from "@playwright/test"
test("getByAltText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let logo:Locator=page.getByAltText("Tricentis Demo Web Shop",{exact:true})
await expect(logo).toBeVisible()
})
test("getByText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let text:Locator= page.getByText("Featured products",{exact:true})
await expect(text).toBeVisible()
})
test("getByRole",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByRole("link",{name:'Register'}).click()
await page.getByRole("radio",{name:'Male',exact:true}).click()
await page.getByRole("textbox",{name:'First name:'}).fill("amruta")
await page.waitForTimeout(3000)
//firstname,lastname,password,confirm password,register button
})
test("getByLabel",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByRole("link",{name:'Log in'}).click()
await page.getByLabel("Email:").fill("amruta")
await page.getByLabel("Password:").fill("amruta@123")
await page.waitForTimeout(2000)
})
test("getByPlaceHolder",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder("Search Amazon.in").fill("mobile")
    await page.waitForTimeout(3000)
})
test("getByTitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByTitle("Show details for Build your own cheap computer")
    .first().click()
    await page.waitForTimeout(3000)
})
test.only("getBytestId",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
   await page.getByTestId("username").fill("amruta")
    await page.waitForTimeout(3000)
})
