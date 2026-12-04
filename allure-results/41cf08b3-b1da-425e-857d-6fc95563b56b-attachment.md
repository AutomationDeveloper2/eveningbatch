# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginPom.spec.ts >> login+pommethod+ddt
- Location: tests\loginPom.spec.ts:16:6

# Error details

```
Error: locator.fill: Page crashed
Call log:
  - waiting for locator('#user-name')

```

# Test source

```ts
  1  | 
  2  | import {Page,Locator} from "@playwright/test"
  3  | class loginPage{
  4  |      page:Page;
  5  |      username:Locator;
  6  |      password:Locator;
  7  |      loginbutton:Locator;
  8  |      constructor(page:Page){
  9  |     this.page=page
  10 |     this.username= page.locator("#user-name")
  11 |     this.password= page.locator("#password")
  12 |     this.loginbutton= page.locator("#login-button")
  13 |      }
  14 |      async loginmethod(url:string,username:string,password:string){
  15 |         await this.page.goto(url)
> 16 |         await this.username.fill(username)
     |                             ^ Error: locator.fill: Page crashed
  17 |         await this.password.fill(password)
  18 |         await this.loginbutton.click()
  19 |      }
  20 | }
  21 | export default loginPage
  22 | 
```