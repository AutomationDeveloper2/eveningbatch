import {test} from "@playwright/test"
test("XpathByAttribute",async({page})=>{
 await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
 await page.locator("//input[@placeholder='Username']").fill("Admin")
 await page.locator("//input[@name='password']").fill("admin123")
 await page.locator("//button[@type='submit']").click()
 await page.waitForTimeout(2000)
})
// test.only("XpathByText",async({page})=>{
//  await page.goto("https://www.saucedemo.com/")
// await page.pause()
// await page.locator("#user-name").fill("standard_user")
// await page.locator("[type='password']").fill("secret_sauce")
// await page.locator(".submit-button").click()
// await page.locator("//div[text()='Sauce Labs Backpack']").click()
//  await page.waitForTimeout(2000)
// })

// test("XpathByContains",async({page})=>{
//  await page.goto("https://www.amazon.in/")
// await page.locator("//input[contains(@id,'twotab')]").fill("mobile")
// await page.locator("//input[contains(@id,'nav-search')]").click()
// await page.locator("//span[contains(text(),'Samsung Galaxy S25 Ultra 5G')] ")
// .first().click()
// await page.waitForTimeout(2000)
// })

// test("XpathByMultipleAttribute",async({page})=>{
//  await page.goto("https://demowebshop.tricentis.com/")
// await page.locator("//input[@type='text' and @value='Search store']").fill("mobile")
// await page.waitForTimeout(2000)
// })
// test("XpathByMultipleAttribute2",async({page})=>{
//  await page.goto("https://demowebshop.tricentis.com/")
// await page.locator("//input[@type='text' and @value='Search store']").fill("mobile")
// await page.waitForTimeout(2000)
// })
test("XpathByMultipleAttribute",async({page})=>{
 await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator("//input[@type='search' and @name='search' and @title='Search Wikipedia [alt-f]']").fill("hello")
await page.waitForTimeout(2000)
})

test("XpathBySurrounding",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/gift-cards")
 await page.
 locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
await page.waitForTimeout(2000)
})
test("XpathByStarts-with",async({page})=>{
 await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@id,'twotab')]").fill("mobile")
await page.locator("//input[starts-with(@id,'nav')]").click()
await page.locator("//span[starts-with(text(),'Samsung Galaxy S25 Ultra 5G')] ")
.first().click()
await page.waitForTimeout(2000)
})
test("XpathByindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// await page.locator("(//input[@value='Add to cart'])[5]").click()
// await page.locator("(//input[@value='Add to cart'])[last()]").click()
// await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
await page.locator("(//a[normalize-space(text())='Books'])[1]").click()
await page.waitForTimeout(2000)
})

test.only("XpathByaxes",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator
("//a[text()='14.1-inch Laptop']/ancestor::div[@class='product-item']//input[@value='Add to cart']").click()
await page.waitForTimeout(2000)
})