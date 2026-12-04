# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AutoWait.spec.ts >> XpathByAttribute
- Location: tests\AutoWait.spec.ts:3:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@name=\'paword\']')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]: Admin
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import {test} from "@playwright/test"
  2  | test.use({actionTimeout:25000})
  3  | test.only("XpathByAttribute",async({page})=>{
  4  |  page.setDefaultTimeout(40000)
  5  |  await page.goto
  6  |  ("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  7  |  await page.locator("//input[@placeholder='Username']").fill("Admin")
> 8  |  await page.locator("//input[@name='paword']").fill("admin123")
     |                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |  await page.locator("//button[@type='submit']").click({timeout:1000})
  10 | })
  11 | test("XpathByText",async({page})=>{
  12 |  await page.goto("https://www.saucedemo.com/")
  13 | await page.locator("#user-name").fill("standard_user")
  14 | await page.locator("[type='password']").fill("secret_sauce")
  15 | await page.locator(".submit-button").click()
  16 | await page.locator("//div[text()='Sauce Labs Backpack']").click()
  17 | })
  18 | 
  19 | 
```