import {test,expect} from "@playwright/test"
test("new tab",async({browser})=>{
let context=await browser.newContext()  
let parentpage=await context.newPage()  
await parentpage.goto("https://testautomationpractice.blogspot.com/")

let [childtab]=await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click()
])
console.log(await parentpage.title())
expect(parentpage).toHaveURL("https://testautomationpractice.blogspot.com/")
console.log(await childtab.title())
expect(childtab).toHaveURL("https://www.pavantestingtools.com/")
})


test("new window",async({browser})=>{
let context=await browser.newContext()  
let parentpage=await context.newPage()  
await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")

let [childwindow]=await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("//button[text()='view more']").first().click()
])
await parentpage.waitForTimeout(2000)
await expect(childwindow).toHaveURL
("https://demoapps.qspiders.com/ui/browser/product/1")
})

test("new tab1",async({browser})=>{
let context=await browser.newContext()  
let parentpage=await context.newPage()  
await parentpage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
let [childtab]=await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//button[text()='view more']").first().click()
])
let text=await childtab.locator("//h1[text()='Luxury Watch']").textContent()
console.log(text)
await expect(childtab.locator("//h1[text()='Luxury Watch']")).
toContainText("Luxury Watch")
})

test("mutiple window",async({browser})=>{
let context=await browser.newContext()  
let parentpage=await context.newPage()  
await parentpage.goto("https://www.shoppersstack.com/products_page/70")   
let [newwindow]=await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("#compare").first().click()
])
await newwindow.waitForLoadState("load")
await parentpage.waitForTimeout(2000)
let allwindows= context.pages()
console.log(allwindows.length)

console.log(allwindows[0].url())
console.log(allwindows[1].url())
console.log(allwindows[2].url())
console.log(allwindows[3].url())

for(const pw of allwindows){
    const titleofwindow=await pw.title()
    if(titleofwindow.includes('Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!')){
    await pw.setViewportSize({width:1366,height:768})
    let serachfield= pw.locator("[placeholder='Search for Products, Brands and More']")
    .first()
    await  serachfield.fill("iphone")
    await expect(serachfield).toHaveValue("iphone")
    }
}
})


