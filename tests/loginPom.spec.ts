import {test} from "@playwright/test"
import loginPage from "../pages/loginPage"
import data from "../testdata/login.json"
test("login+pom",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
let loginpage=new loginPage(page)
await loginpage.username.fill("student")
await loginpage.password.fill("Password123")
await loginpage.loginbutton.click()
})

test("login+pommethod",async({page})=>{
let loginpage=new loginPage(page)
await loginpage.loginmethod("https://practicetestautomation.com/practice-test-login/","student","Password123")
})
test.only("login+pommethod+ddt",async({page})=>{
let loginpage=new loginPage(page)
let Url=data.url
let Username=data.username
let Password=data.password
await loginpage.loginmethod(Url,Username,Password)
})
