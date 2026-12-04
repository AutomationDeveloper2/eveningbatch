import {expect, test} from "@playwright/test"
test("elementBasedWait",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")
//elementbasedwait-text
//  await page.locator("//div[@role='row']",{hasText:'for woman'}).waitFor()

//elementbasedwait-timeout
// await page.locator("//div[@role='row']").first().waitFor({timeout:1000})

//elementbasedwait-state
//  await page.locator("//div[@role='row']").first().waitFor({state:'visible'})

//elementbasedwait-selector
await page.waitForSelector("//div[@role='row']")
let autosuggestion:string[]= await page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion)
})

test("pagewait-navigation",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login")
    await page.locator("#username").fill("tomsmith")
    await page.locator("#password").fill("SuperSecretPassword!")
    await Promise.all([
         page.waitForNavigation(),
         page.locator("[type='submit']").click()  
    ])
    await expect(page).toHaveURL(/secure/)

})  
test("pagewait-loadstate",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart").click()
    // await page.waitForLoadState('domcontentloaded')
   // await page.waitForLoadState('load')
   await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(/cart/)
})  

test.only("pagewait-event",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hi ,im want download a file")
 let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
     console.log(await downloadfile.path())
})  

test.only("customwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart").click()
    await page.waitForFunction(()=>{
        return document.readyState==='complete'
    })
})  

test("custom",async({page})=>{
 await page.goto("https://www.amazon.in/")
 await page.locator("input#twotabsearchtextbox").fill("shoes")

  await page.waitForFunction(()=>{
      let ele= document.querySelectorAll(".s-suggestion-container")
      ele.length>1
    })
let autosuggestion:string[]= await page.locator("//div[@role='row']")
.allInnerTexts()
console.log(autosuggestion)
})
