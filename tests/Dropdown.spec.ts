import {Locator, test} from "@playwright/test"
test("standarddropdown",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
let country = page.locator("#select3");
let state=page.locator("#select5");
let city=page.locator("//label[text()='City']/..//select")
//by using value
await country.selectOption({value:'India'})

//by using label 
await state.selectOption({label:'Kerala'})

//by using indexing 
await city.selectOption({index:1})

//to fetch all option 
//   const alloption:string[]=await country.allTextContents()
//   console.log(alloption)

//to fetch the value which is select currently
// console.log(await country.inputValue())

//to fetch only the option
let option =await page.locator("#select3 option[value='Germany']").textContent()
console.log(option)
})
test("custom dropdown",async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectOne").click()
//select the required option
await page.getByText("Mr.",{exact:true}).click()
await page.waitForTimeout(2000)
})

test("multi-select dropdrown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
   let multiselect= page.locator("#select-multiple-native");
//by value
   await multiselect.selectOption([
    {value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
    {value:'Mens Casual Premium Slim Fit T-Shirts '},
    {value:'Mens Cotton Jacket'}
   ])
//by label
//    await multiselect.selectOption([
//     {label:'Mens Casual Slim Fit...'},
//     {label:'Solid Gold Petite Mi...'},
//     {label:'White Gold Plated Pr...'}
//    ])
//by index
//    await multiselect.selectOption([
//     {index:0},
//     {index:1},
//     {index:2}
//    ])
//deselect value
//  await multiselect.selectOption([
//     {value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
//     {value:'Mens Casual Premium Slim Fit T-Shirts '}
//    ])
//deselect all option
await multiselect.selectOption([])
})

test.only("AutoSuggestion",async({page})=>{
    await page.goto("https://www.amazon.com/")
    await page.locator("#twotabsearchtextbox").fill("shoes")
    let suggestion:Locator[]=await page.locator("//div[@role='row']").all()
    for(let allsuggestion of suggestion){
     let  text= await allsuggestion.textContent()
     if(text?.includes(" for women"))
     {
        await allsuggestion.click()
        break;
     }
    }
    await page.waitForTimeout(3000)
})