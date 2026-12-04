import {test} from "@playwright/test"
test("AbsoluteXpath",async({page})=>{
await page.goto("file:///C:/Users/Qsp/Desktop/register.html")
await page.locator('xpath=/html/body/form/input[1]').fill("amruta")
await page.waitForTimeout(2000)
})