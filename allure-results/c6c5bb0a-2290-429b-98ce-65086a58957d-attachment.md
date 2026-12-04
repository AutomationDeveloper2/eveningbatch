# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Dropdown.spec.ts >> AutoSuggestion
- Location: tests\Dropdown.spec.ts:65:6

# Error details

```
TimeoutError: locator.fill: Timeout 25000ms exceeded.
Call log:
  - waiting for locator('#twotabsearchtextbox')
    - waiting for "https://www.amazon.com/" navigation to finish...
    - navigated to "https://www.amazon.com/"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - heading "Click the button below to continue shopping" [level=4] [ref=f1e9]
    - button "Continue shopping" [ref=f1e18] [cursor=pointer]
  - generic [ref=f1e21]:
    - link "Conditions of Use" [ref=f1e22] [cursor=pointer]:
      - /url: https://www.amazon.com/gp/help/customer/display.html/ref=footer_cou?ie=UTF8&nodeId=508088
    - link "Privacy Policy" [ref=f1e23] [cursor=pointer]:
      - /url: https://www.amazon.com/gp/help/customer/display.html/ref=footer_privacy?ie=UTF8&nodeId=468496
  - generic [ref=f1e24]: © 1996-2025, Amazon.com, Inc. or its affiliates
```

# Test source

```ts
  1  | import {Locator, test} from "@playwright/test"
  2  | test("standarddropdown",async({page})=>{
  3  | await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
  4  | let country = page.locator("#select3");
  5  | let state=page.locator("#select5");
  6  | let city=page.locator("//label[text()='City']/..//select")
  7  | //by using value
  8  | await country.selectOption({value:'India'})
  9  | 
  10 | //by using label 
  11 | await state.selectOption({label:'Kerala'})
  12 | 
  13 | //by using indexing 
  14 | await city.selectOption({index:1})
  15 | 
  16 | //to fetch all option 
  17 | //   const alloption:string[]=await country.allTextContents()
  18 | //   console.log(alloption)
  19 | 
  20 | //to fetch the value which is select currently
  21 | // console.log(await country.inputValue())
  22 | 
  23 | //to fetch only the option
  24 | let option =await page.locator("#select3 option[value='Germany']").textContent()
  25 | console.log(option)
  26 | })
  27 | test("custom dropdown",async({page})=>{
  28 | await page.goto("https://demoqa.com/select-menu")
  29 | await page.locator("#selectOne").click()
  30 | //select the required option
  31 | await page.getByText("Mr.",{exact:true}).click()
  32 | await page.waitForTimeout(2000)
  33 | })
  34 | 
  35 | test("multi-select dropdrown",async({page})=>{
  36 |     await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
  37 |    let multiselect= page.locator("#select-multiple-native");
  38 | //by value
  39 |    await multiselect.selectOption([
  40 |     {value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
  41 |     {value:'Mens Casual Premium Slim Fit T-Shirts '},
  42 |     {value:'Mens Cotton Jacket'}
  43 |    ])
  44 | //by label
  45 | //    await multiselect.selectOption([
  46 | //     {label:'Mens Casual Slim Fit...'},
  47 | //     {label:'Solid Gold Petite Mi...'},
  48 | //     {label:'White Gold Plated Pr...'}
  49 | //    ])
  50 | //by index
  51 | //    await multiselect.selectOption([
  52 | //     {index:0},
  53 | //     {index:1},
  54 | //     {index:2}
  55 | //    ])
  56 | //deselect value
  57 | //  await multiselect.selectOption([
  58 | //     {value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
  59 | //     {value:'Mens Casual Premium Slim Fit T-Shirts '}
  60 | //    ])
  61 | //deselect all option
  62 | await multiselect.selectOption([])
  63 | })
  64 | 
  65 | test.only("AutoSuggestion",async({page})=>{
  66 |     await page.goto("https://www.amazon.com/")
> 67 |     await page.locator("#twotabsearchtextbox").fill("shoes")
     |                                                ^ TimeoutError: locator.fill: Timeout 25000ms exceeded.
  68 |     let suggestion:Locator[]=await page.locator("//div[@role='row']").all()
  69 |     for(let allsuggestion of suggestion){
  70 |      let  text= await allsuggestion.textContent()
  71 |      if(text?.includes(" for women"))
  72 |      {
  73 |         await allsuggestion.click()
  74 |         break;
  75 |      }
  76 |     }
  77 |     await page.waitForTimeout(3000)
  78 | })
```