import {Locator, test} from "@playwright/test"
test("ass",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let link= page.locator("//a")
 const count=await link.count()//95
 for(let i=0;i<count;i++){
        console.log(await link.nth(i).innerText())
     }
})
test("ass1",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
  let allproduct:Locator[]=await 
  page.locator("(//h2[@class='product-title'])[position()>4]").all()
  for(let a of allproduct){
    console.log(await a.innerText())
  }
})

test("fill",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").fill("hello")
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").fill("mobile")
await page.waitForTimeout(2000)
})
test
("type",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").type("hello")
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").type("mobile")
await page.waitForTimeout(2000)
})
test("clear and click",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input#small-searchterms").type("hello")
await page.locator("input#small-searchterms").clear()
await page.waitForTimeout(2000)
await page.locator("input#small-searchterms").fill("laptop")
await page.locator(".button-1.search-box-button").click()
await page.waitForTimeout(2000)
})
test("innerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let textofelement:string=await page.getByRole("link",
// {name:'$25 Virtual Gift Card',exact: true}).innerText()
// console.log(textofelement)
  let allproduct:Locator= page.locator(".product-title")
  console.log(allproduct)
//   console.log(await allproduct.nth(2).innerText())
   const count=await allproduct.count()
     for(let i=0;i<count;i++){
        console.log(await allproduct.nth(i).innerText())
     }
})
test("textcontext",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let textofelement:string=await page.getByRole("link",
// {name:'$25 Virtual Gift Card',exact: true}).textcontent()
// console.log(textofelement)
  let allproduct:Locator= page.locator(".product-title")
  console.log(allproduct)
//   console.log(await allproduct.nth(2).textcontent())
   const count=await allproduct.count()
     for(let i=0;i<count;i++){
        console.log(await allproduct.nth(i).textContent())
     }
})
test("inputvalue",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("input#small-searchterms")
await textfield.fill("hello")
console.log(await textfield.inputValue())
})
test("allinnerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let allproduct:string[]= await page.locator(".product-title").allInnerTexts()
 console.log(allproduct)
})

test("allStextcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let allproduct:string[]= await page.locator(".product-title").allTextContents()
 console.log(allproduct)
})
test("all",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//  let allproduct= page.locator(".product-title")
// console.log(allproduct)
let allproduct:Locator[]= await page.locator(".product-title").all()
for(let product of allproduct){
  console.log(await product.innerText())
}
// console.log(allproduct)
})
test("getAttribute",async({page})=>{
  
await page.goto("https://demowebshop.tricentis.com/")
let textfield:Locator= page.locator("input#small-searchterms")
console.log(await textfield.getAttribute("type"))
console.log(await textfield.getAttribute("class"))
console.log(await textfield.getAttribute("id"))
console.log(await textfield.getAttribute("value"))
})
test("isvisble",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[type='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img:Locator= page.locator("[alt='Sauce Labs Backpack']")
await page.waitForTimeout(2000)
console.log(await img.isVisible())
})
test("isenabled",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123")
await page.waitForTimeout(2000)
let button = page.locator("[aria-label='Log In']")
console.log(await button.isEnabled())
})
test("isdisable",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123")
await page.waitForTimeout(2000)
let button = page.locator("[aria-label='Log In']")
console.log(await button.isDisabled())
})
test("iseditable",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield:Locator= page.locator("input#small-searchterms")
console.log(await textfield.isEditable())
})
test("check and uncheck ",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
await page.locator("#female").check()
await page.waitForTimeout(2000)
//checkboxes
await page.locator("#monday").check()
await page.locator("#tuesday").check()
await page.waitForTimeout(2000)
await page.locator("#monday").uncheck()
await page.locator("#tuesday").uncheck()
await page.waitForTimeout(2000)
})
test("ischecked",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
console.log(await page.locator("#female").isChecked())
await page.locator("#female").check()
console.log(await page.locator("#female").isChecked())
})
test.only("waitfor",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[type='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img:Locator= page.locator("[alt='Sauce Labs Backpack']")
 await page.locator("[alt='Sauce Labs Backpack']").
 waitFor({state:'visible',timeout:2000})
console.log(await img.isVisible())
})