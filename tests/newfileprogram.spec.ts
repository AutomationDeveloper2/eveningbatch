import {test,expect} from "@playwright/test"
test("verify the titleOf page--junior222",async({page})=>{
await page.goto("https://www.instagram.com/")
await expect(page).toHaveTitle("Instagram")
let titleofpage:string =await page.title()
console.log(titleofpage)
})
