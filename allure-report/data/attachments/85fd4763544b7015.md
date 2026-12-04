# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.spec.ts >> screenshotbyconfig
- Location: tests\screenshot.spec.ts:13:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": standard_user1
    - textbox "Password": secret_sauce
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test"
  2  | 
  3  | test("screenshot",async({page})=>{
  4  | await page.goto("https://demowebshop.tricentis.com/")
  5  | let timestamp=Date.now()
  6  | await page.screenshot({path:'screenshot/demo'+timestamp+'.png',
  7  |     fullPage:true})
  8  | 
  9  | let logo= page.getByAltText("Tricentis Demo Web Shop")
  10 | logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})
  11 | })
  12 | 
  13 | test.only("screenshotbyconfig",async({page})=>{
  14 |  await page.goto("https://www.saucedemo.com/")
  15 | await page.locator("#user-name").fill("standard_user1")
  16 | await page.locator("[type='password']").fill("secret_sauce")
  17 | await page.locator(".submit-button").click()
> 18 | await expect(page).toHaveURL
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  19 | ("https://www.saucedemo.com/inventory.html")
  20 | })
  21 | 
```