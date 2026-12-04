import {expect, test} from "@playwright/test"
test("withoutAssertion",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
let actualurl=page.url()
if(actualurl=="https://en.wikipedia.org/wiki/e")
    {console.log("url is correct,pass")}
    else{console.log("url is not correct,fail")}
})
test("autoRetryingAssertion",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")

//toHaveURL= !only excat match --> not partial match
await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")

//toHaveTitle= !only exact title ---> not partial title  
await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout:2000})

//tobevisible()= IT WILL CHECK WHETHER THE ELEMENT IS VISIBLE OR NOT
let textfield= page.locator("[placeholder='Search Wikipedia']").first()
expect(textfield).toBeVisible()

//! if u want to print the value which is present in the input field use ---> inputValue()
//! if u want to validate the value present in the input field use --> toHaveValue()
//toHaveValue() accepts an argument representing the expected value present in the input field.
await textfield.fill("mobile")
await expect(textfield).toHaveValue("hello")

//tocontainText =//! it will check for partial/ substring visible text
await expect(page.locator("//a[text()='Wikipedia']")).toContainText("Wiki")

//tohavetext()=  //! it will check for exact text / string visible text
await expect(page.locator("//a[text()='Wikipedia']")).toHaveText("Wikipedia")

//tohaveScreenshot()=whether the actual screenshot matches the expected screenshot.
await expect(page).toHaveScreenshot("wiki.png")
})

test("non-RetryingAssertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//tobe=
let title:string=await page.title()
expect(title).toBe("Demo Web Shop")
let url:string= page.url()
expect(url).toBe("https://demowebshop.tricentis.com/")
let text=await page.getByRole("link",{name:'Register'}).textContent()
expect(text).toBe("Register")

//toMatch
expect(text).toMatch(/Reg/)

//tocontain()
expect(text).toContain("Regist")

//tobeGreaterthan()
let count=await page.locator("//a").count();
expect(count).toBeGreaterThan(50)

//toBrTruthy
let status="hi"
expect(status).toBeTruthy()

//undefined
let name="amruta"
expect(name).toBeUndefined()
})

test("negative assertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

//toHaveURL= !only excat match --> not partial match
await expect(page).not.toHaveURL("https://demowebshop.tricentis.com/")

//tobe
let title:string=await page.title()
expect(title).not.toBe("Demo Web Shop")
})

test.only("soft assertion",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

//toHaveURL= !only excat match --> not partial match
await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/")

//toHaveTitle= !only exact title ---> not partial title  
await expect.soft(page).toHaveTitle("Demo Web Shop",{timeout:2000})

let text=await page.getByRole("link",{name:'Register'}).textContent()
expect.soft(text).toBe("Register")

})

test.only("custom message",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

//toHaveURL= !only excat match --> not partial match
await expect(page,'page url is incorrect').toHaveURL("https://demowebshop.tricentis.com/")

//toHaveTitle= !only exact title ---> not partial title  
await expect(page,'page title is incorrect').toHaveTitle("Demo Web Shop",
    {timeout:2000})

let text=await page.getByRole("link",{name:'Register'}).textContent()
expect(text,'text is not matching').toBe("Register")
})