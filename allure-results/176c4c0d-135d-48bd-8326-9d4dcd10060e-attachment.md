# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dialog.spec.ts >> dialog1
- Location: tests\dialog.spec.ts:30:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#demo')
Expected: "Hello Harry Potter! How are you today?"
Received: "User cancelled the prompt."
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('#demo') with timeout 5000ms
  - waiting for locator('#demo')
    14 × locator resolved to <p id="demo">User cancelled the prompt.</p>
       - unexpected value "User cancelled the prompt."

```

```yaml
- paragraph: User cancelled the prompt.
```

# Test source

```ts
  1  | import {expect, test} from "@playwright/test"
  2  | test("dialog",async({page})=>{
  3  |  await page.goto("https://testautomationpractice.blogspot.com/")
  4  | page.on("dialog",async(dialog)=>{
  5  |     console.log(dialog.type())//return type of popup
  6  |     console.log(dialog.message())//return message from popup 
  7  |     if(dialog. type()==="alert"){
  8  |        await dialog.accept()
  9  |        expect(dialog.message()).toContain("I am an alert box!")
  10 |     }
  11 |     else if(dialog.type()==="confirm"){
  12 |          await dialog.accept()
  13 |          expect(dialog.message()).toContain("Press a button!")
  14 |     }
  15 |     else if(dialog.type()==="prompt"){
  16 |         expect(dialog.message()).toContain("Please enter your name:")
  17 |         expect(dialog.defaultValue()).toContain("Harry Potter")
  18 |         await dialog.accept("amruta")
  19 |     }
  20 | })
  21 |  //simple alert 
  22 |  await page.locator("#alertBtn").click()
  23 | //confirmation 
  24 | await page.locator("#confirmBtn").click()
  25 | expect(page.locator("#demo")).toHaveText("You pressed OK!")
  26 |  //prompt 
  27 | await page.locator("#promptBtn").click()
  28 | expect(page.locator("#demo")).toHaveText("Hello amruta! How are you today?")
  29 | })
  30 | test.only("dialog1",async({page})=>{
  31 |  await page.goto("https://testautomationpractice.blogspot.com/")
  32 | page.once("dialog",async(dialog)=>{
  33 |     console.log(dialog.type())//return type of popup
  34 |     console.log(dialog.message())//return message from popup 
  35 |     if(dialog. type()==="alert"){
  36 |        await dialog.accept()
  37 |        expect(dialog.message()).toContain("I am an alert box!") }
  38 |     else if(dialog.type()==="confirm"){
  39 |          await dialog.accept()
  40 |          expect(dialog.message()).toContain("Press a button!") }
  41 |     else if(dialog.type()==="prompt"){
  42 |         expect(dialog.message()).toContain("Please enter your name:")
  43 |         expect(dialog.defaultValue()).toContain("Harry Potter")
  44 |         await dialog.accept("amruta")}
  45 | })
  46 |  //simple alert 
  47 |  await page.locator("#alertBtn").click()
  48 | //confirmation 
  49 | await page.locator("#confirmBtn").click()
  50 | expect(page.locator("#demo")).toHaveText("You pressed Cancel!")
  51 | await page.waitForTimeout(5000)
  52 |  //prompt 
  53 | await page.locator("#promptBtn").click()
> 54 | expect(page.locator("#demo")).toHaveText("Hello Harry Potter! How are you today?")
     |                               ^ Error: expect(locator).toHaveText(expected) failed
  55 | await page.waitForTimeout(5000)
  56 | })
```