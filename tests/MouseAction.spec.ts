import {test,expect} from "@playwright/test"
test("click",async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
// await page.locator("#btn").click()//left click
// await expect(page.locator(".text-green-600")).toContainText("You selected")

await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
// await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
// await page.locator("//div[text()='Yes']").click({button:'middle'})
// await expect(page.locator("//div[text()='Yes']")).toContainText("Yes")

//boundingbox
let box=await page.locator("#btn_a").boundingBox()
// console.log(box)
await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:'right'})
await page.waitForTimeout(2000)
})
test("doubleClick",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
// await page.locator("#btn_a").click({clickCount:2})
// await page.locator("#btn_a").dblclick()
// await expect(page.locator(".text-green-600")).toContainText("You selected")

let box=await page.locator("#btn_a").boundingBox()
// await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2})
await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2)
})

test("clickandhold",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
// await page.locator("#circle").hover()
let circle=await page.locator("#circle").boundingBox()
await page.mouse.move(circle!.x+circle!.width/2,circle!.y+circle!.height/2)
await page.mouse.down()
await page.waitForTimeout(5000)
await page.mouse.up()
})

test.only("dragAndDrop",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
let sourcelement= page.locator("//div[text()='Mobile Charger']")
let targetelement=page.locator("//div[text()='Mobile Accessories']/parent::div")
//1 way //locator based method 
await sourcelement.dragTo(targetelement)
await page.waitForTimeout(5000)

// //2 way//hover(),mouse.down,mouse up
// await page.locator("//div[text()='Mobile Charger']").hover()
// await page.mouse.down()
// page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
// await page.mouse.up()
// await page.waitForTimeout(5000)

// //3 way //move,down,up
// await page.locator("//div[text()='Mobile Charger']").hover()
// await page.mouse.down()
// let target=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
// await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
// await page.mouse.up()
// await page.waitForTimeout(5000)
})

test("scrolling",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
await page.waitForTimeout(2000)
await page.mouse.wheel(0,1000)//down
await page.waitForTimeout(2000)
await page.mouse.wheel(0,-500)//up
await page.waitForTimeout(2000)

//scroll to element
await page.goto("https://doodles.google/")
await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)


})
test("clickandholdassign1",async({page})=>{
     await page.goto("https://yonobusiness.sbi.bank.in/yonobusinesslogin")
     await page.waitForTimeout(5000)
      await page.locator("#password").fill("arad123") 
     await page.locator("//img[@src='assets/img/Revamp/icon_eye_close.svg']").hover()
        await page.mouse.down()
        await expect(page.locator("#password")).toHaveText("arad123") 
        await page.waitForTimeout(3000) 
        await page.mouse.up() 
        })
     