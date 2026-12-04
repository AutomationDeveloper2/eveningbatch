import {test} from "@playwright/test"
// test("test1",()=>{
//     console.log("test1 executed");
// })
// // test.skip("test2",()=>{
// //     console.log("test2 executed")
// // })
// // test.only("test3",()=>{
// //     console.log("test3 executed")
// // })
// // test.fail("fail",async({page})=>{
// //   await  page.goto("https://www.instgram.com/")
// // })
// test.fixme("fail",async({page})=>{
//   await  page.goto("https://www.instgram.com/")
// })
// test("slow",async({page})=>{
//     test.slow();
// console.log(test.info().timeout)
//   await  page.goto("https://www.instagram.com/")
// })
test.describe("login",()=>{
test("valid login",({page})=>{
  console.log("valid login")
})
test("Invalid login",({page})=>{
  console.log("invalid login")
})
})
test("setTimeout",async({page})=>{
  test.setTimeout(60000)
  await page.goto("https://www.instagram.com/") 
})