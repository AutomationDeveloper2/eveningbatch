import {expect, test} from "@playwright/test"
// test("frame",async({page})=>{
// await page.goto("https://ui.vision/demo/webtest/frames/")
// await page.locator("[name='mytext1']").fill("aaa")
// })


test("single frame",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
//first way 
// let frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
// await frame1!.locator("[name='mytext1']").fill("hello")
// await page.waitForTimeout(2000)

//second way 
// let frame1=page.frameLocator("[src='frame_1.html']")
// await frame1.locator("[name='mytext1']").fill("hello")
// await page.waitForTimeout(2000)

//3 way 
let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
await frame1.locator("[name='mytext1']").fill("hello")
await page.waitForTimeout(2000)
})

// test("multiple frame",async({page})=>{
// await page.goto("https://ui.vision/demo/webtest/frames/")
// //locate aal the frame and perform action it 
// })

test.only("nested frame",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
let parentframe= page.frameLocator("//frame[@src='frame_3.html']")
let childframe=parentframe.frameLocator("//iframe")
let radiobutton=childframe.
locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
await radiobutton.check()
await page.waitForTimeout(2000)
await expect(radiobutton).toBeChecked()
})
