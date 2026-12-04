import {test} from "@playwright/test"
test("cssSelector",async({page})=>{
await page.goto("https://www.saucedemo.com/")
//id or tagname+id
await page.locator("#user-name").fill("amruta")
//await page.locator("input#user-name").fill("amruta")

//attribute or tagname+attribute
await page.locator("[type='password']").fill("1234567")
//await page.locator("input[type='password']").fill("1234567")

//class or tagname+class
await page.locator(".submit-button").click()
//await page.locator("input.submit-button").click()
await page.waitForTimeout(2000)
})