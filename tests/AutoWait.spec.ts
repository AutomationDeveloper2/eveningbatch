import {test} from "@playwright/test"
test.use({actionTimeout:25000})
test.only("XpathByAttribute",async({page})=>{
 page.setDefaultTimeout(40000)
 await page.goto
 ("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
 await page.locator("//input[@placeholder='Username']").fill("Admin")
 await page.locator("//input[@name='password']").fill("admin123")
 await page.locator("//button[@type='submit']").click({timeout:1000})
})
test("XpathByText",async({page})=>{
 await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[type='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
})

