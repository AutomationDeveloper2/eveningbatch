import {test} from "@playwright/test"
test("hardcodedwait",async({page})=>{
 await page.goto
 ("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")//1 sec
 await page.waitForTimeout(2000)
 await page.locator("//input[@placeholder='Username']").fill("Admin")
  await page.waitForTimeout(2000)
 await page.locator("//input[@name='password']").fill("admin123")
  await page.waitForTimeout(2000)
 await page.locator("//button[@type='submit']").click()
})

test.only("hardcodewait1",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")
 await page.waitForTimeout(2000)
 let autosuggestion=await 
 page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion)
})