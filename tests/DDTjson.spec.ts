import {test,expect} from "@playwright/test"
// Import the JSON file (data.json) from the testdata folder
import data from "../testdata/validandInvalid.json"
test.describe("saucedemo login with valid and invalid data",()=>{

for(const {id,url,username,password,assertion} of data.valid){
test(`saucedemo login with valid data ${id}`,
    async({page})=>{
await page.goto(url)
await page.locator("#user-name").fill(username)
await page.locator("#password").fill(password)
await page.locator("#login-button").click()
await expect(page).toHaveURL(assertion)
})
}

for(const {id,url,username,password,assertion} of data.invalid){
test(`saucedemo login with invalid data ${id}`,
    async({page})=>{
await page.goto(url)
await page.locator("#user-name").fill(username)
await page.locator("#password").fill(password)
await page.locator("#login-button").click()
await expect(page).toHaveURL(assertion)
})
}
})


// test.describe("mutipleset",()=>{
// for(const d of data){
// test(`multiple set of data ${d.id}`,()=>{
//     console.log(d.url)
//     console.log(d.username)
//     console.log(d.password)
//     console.log(d.assertion) 
// })
// }
// })

// test.describe("saucedemo login with mutiple set of data",()=>{
// for(const {id,url,username,password,assertion} of data){
// test(`saucedemo login with mutiple set of data ${id}`,async({page})=>{
// await page.goto(url)
// await page.locator("#user-name").fill(username)
// await page.locator("#password").fill(password)
// await page.locator("#login-button").click()
// await expect(page).toHaveURL(assertion)
// })
// }
// })


// test("singlesetdata",()=>{
//     console.log(data.url)
//     console.log(data.username)
//     console.log(data.password)
//     console.log(data.assertion)
// })
// test("saucedemo login with single set of data",async({page})=>{
// await page.goto(data.url)
// await page.locator("#user-name").fill(data.username)
// await page.locator("#password").fill(data.password)
// await page.locator("#login-button").click()
// await expect(page).toHaveURL(data.assertion)
// })




