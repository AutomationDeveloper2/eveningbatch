# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assertion.spec.ts >> soft assertion
- Location: tests\Assertion.spec.ts:78:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Demo  Shop"
Received: "Demo Web Shop"
Timeout:  2000ms

Call log:
  - Expect "soft toHaveTitle" with timeout 2000ms
    10 × locator resolved to <html>…</html>
       - unexpected value "Demo Web Shop"

```

```yaml
- link "Tricentis Demo Web Shop":
  - /url: /
  - img "Tricentis Demo Web Shop"
- list:
  - listitem:
    - link "Register":
      - /url: /register
  - listitem:
    - link "Log in":
      - /url: /login
  - listitem:
    - link "Shopping cart (0)":
      - /url: /cart
  - listitem:
    - link "Wishlist (0)":
      - /url: /wishlist
- status
- textbox: Search store
- button "Search"
- list:
  - listitem:
    - link "Books":
      - /url: /books
  - listitem:
    - link "Computers":
      - /url: /computers
  - listitem:
    - link "Electronics":
      - /url: /electronics
  - listitem:
    - link "Apparel & Shoes":
      - /url: /apparel-shoes
  - listitem:
    - link "Digital downloads":
      - /url: /digital-downloads
  - listitem:
    - link "Jewelry":
      - /url: /jewelry
  - listitem:
    - link "Gift Cards":
      - /url: /gift-cards
- strong: Categories
- list:
  - listitem:
    - link "Books":
      - /url: /books
  - listitem:
    - link "Computers":
      - /url: /computers
  - listitem:
    - link "Electronics":
      - /url: /electronics
  - listitem:
    - link "Apparel & Shoes":
      - /url: /apparel-shoes
  - listitem:
    - link "Digital downloads":
      - /url: /digital-downloads
  - listitem:
    - link "Jewelry":
      - /url: /jewelry
  - listitem:
    - link "Gift Cards":
      - /url: /gift-cards
- strong: Manufacturers
- list:
  - listitem:
    - link "Tricentis":
      - /url: /tricentis
- strong: Popular tags
- list:
  - listitem:
    - link "apparel":
      - /url: /producttag/4/apparel
  - listitem:
    - link "awesome":
      - /url: /producttag/8/awesome
  - listitem:
    - link "book":
      - /url: /producttag/10/book
  - listitem:
    - link "camera":
      - /url: /producttag/13/camera
  - listitem:
    - link "cell":
      - /url: /producttag/12/cell
  - listitem:
    - link "compact":
      - /url: /producttag/9/compact
  - listitem:
    - link "computer":
      - /url: /producttag/6/computer
  - listitem:
    - link "cool":
      - /url: /producttag/3/cool
  - listitem:
    - link "digital":
      - /url: /producttag/16/digital
  - listitem:
    - link "jeans":
      - /url: /producttag/14/jeans
  - listitem:
    - link "jewelry":
      - /url: /producttag/11/jewelry
  - listitem:
    - link "nice":
      - /url: /producttag/1/nice
  - listitem:
    - link "shirt":
      - /url: /producttag/5/shirt
  - listitem:
    - link "shoes":
      - /url: /producttag/7/shoes
  - listitem:
    - link "TCP":
      - /url: /producttag/19/tcp
- link "View all":
  - /url: /producttag/all
- strong: Newsletter
- text: "Sign up for our newsletter:"
- textbox
- button "Subscribe"
- strong: Community poll
- strong: Do you like nopCommerce?
- list:
  - listitem:
    - radio "Excellent"
    - text: Excellent
  - listitem:
    - radio "Good"
    - text: Good
  - listitem:
    - radio "Poor"
    - text: Poor
  - listitem:
    - radio "Very bad"
    - text: Very bad
- button "Vote"
- link:
  - /url: https://www.tricentis.com/speed/
- img
- text: Speed | Tricentis Prev Next 1 2
- heading "Welcome to our store" [level=2]
- paragraph: Welcome to the new Tricentis store!
- paragraph: Feel free to shop around and explore everything.
- strong: Featured products
- link "Picture of $25 Virtual Gift Card":
  - /url: /25-virtual-gift-card
  - img "Picture of $25 Virtual Gift Card"
- heading "$25 Virtual Gift Card" [level=2]:
  - link "$25 Virtual Gift Card":
    - /url: /25-virtual-gift-card
- text: "25.00"
- button "Add to cart"
- link "Picture of 14.1-inch Laptop":
  - /url: /141-inch-laptop
  - img "Picture of 14.1-inch Laptop"
- heading "14.1-inch Laptop" [level=2]:
  - link "14.1-inch Laptop":
    - /url: /141-inch-laptop
- text: "1590.00"
- button "Add to cart"
- link "Picture of Build your own cheap computer":
  - /url: /build-your-cheap-own-computer
  - img "Picture of Build your own cheap computer"
- heading "Build your own cheap computer" [level=2]:
  - link "Build your own cheap computer":
    - /url: /build-your-cheap-own-computer
- text: "800.00"
- button "Add to cart"
- link "Picture of Build your own computer":
  - /url: /build-your-own-computer
  - img "Picture of Build your own computer"
- heading "Build your own computer" [level=2]:
  - link "Build your own computer":
    - /url: /build-your-own-computer
- text: "1200.00"
- button "Add to cart"
- link "Picture of Build your own expensive computer":
  - /url: /build-your-own-expensive-computer-2
  - img "Picture of Build your own expensive computer"
- heading "Build your own expensive computer" [level=2]:
  - link "Build your own expensive computer":
    - /url: /build-your-own-expensive-computer-2
- text: "1800.00"
- button "Add to cart"
- link "Picture of Simple Computer":
  - /url: /simple-computer
  - img "Picture of Simple Computer"
- heading "Simple Computer" [level=2]:
  - link "Simple Computer":
    - /url: /simple-computer
- text: "800.00"
- button "Add to cart"
- heading "Information" [level=3]
- list:
  - listitem:
    - link "Sitemap":
      - /url: /sitemap
  - listitem:
    - link "Shipping & Returns":
      - /url: /shipping-returns
  - listitem:
    - link "Privacy Notice":
      - /url: /privacy-policy
  - listitem:
    - link "Conditions of Use":
      - /url: /conditions-of-use
  - listitem:
    - link "About us":
      - /url: /about-us
  - listitem:
    - link "Contact us":
      - /url: /contactus
- heading "Customer service" [level=3]
- list:
  - listitem:
    - link "Search":
      - /url: /search
  - listitem:
    - link "News":
      - /url: /news
  - listitem:
    - link "Blog":
      - /url: /blog
  - listitem:
    - link "Recently viewed products":
      - /url: /recentlyviewedproducts
  - listitem:
    - link "Compare products list":
      - /url: /compareproducts
  - listitem:
    - link "New products":
      - /url: /newproducts
- heading "My account" [level=3]
- list:
  - listitem:
    - link "My account":
      - /url: /customer/info
  - listitem:
    - link "Orders":
      - /url: /customer/orders
  - listitem:
    - link "Addresses":
      - /url: /customer/addresses
  - listitem:
    - link "Shopping cart":
      - /url: /cart
  - listitem:
    - link "Wishlist":
      - /url: /wishlist
- heading "Follow us" [level=3]
- list:
  - listitem:
    - link "Facebook":
      - /url: http://www.facebook.com/nopCommerce
  - listitem:
    - link "Twitter":
      - /url: https://twitter.com/nopCommerce
  - listitem:
    - link "RSS":
      - /url: /news/rss/1
  - listitem:
    - link "YouTube":
      - /url: http://www.youtube.com/user/nopCommerce
  - listitem:
    - link "Google+":
      - /url: https://plus.google.com/+nopcommerce
- text: Powered by
- link "nopCommerce":
  - /url: http://www.nopcommerce.com/
- text: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Rester"
Received: "Register"
```

# Test source

```ts
  1   | import {expect, test} from "@playwright/test"
  2   | test("withoutAssertion",async({page})=>{
  3   | await page.goto("https://en.wikipedia.org/wiki/Main_Page")
  4   | let actualurl=page.url()
  5   | if(actualurl=="https://en.wikipedia.org/wiki/e")
  6   |     {console.log("url is correct,pass")}
  7   |     else{console.log("url is not correct,fail")}
  8   | })
  9   | test("autoRetryingAssertion",async({page})=>{
  10  | await page.goto("https://en.wikipedia.org/wiki/Main_Page")
  11  | 
  12  | //toHaveURL= !only excat match --> not partial match
  13  | await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")
  14  | 
  15  | //toHaveTitle= !only exact title ---> not partial title  
  16  | await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout:2000})
  17  | 
  18  | //tobevisible()= IT WILL CHECK WHETHER THE ELEMENT IS VISIBLE OR NOT
  19  | let textfield= page.locator("[placeholder='Search Wikipedia']").first()
  20  | expect(textfield).toBeVisible()
  21  | 
  22  | //! if u want to print the value which is present in the input field use ---> inputValue()
  23  | //! if u want to validate the value present in the input field use --> toHaveValue()
  24  | //toHaveValue() accepts an argument representing the expected value present in the input field.
  25  | await textfield.fill("mobile")
  26  | await expect(textfield).toHaveValue("hello")
  27  | 
  28  | //tocontainText =//! it will check for partial/ substring visible text
  29  | await expect(page.locator("//a[text()='Wikipedia']")).toContainText("Wiki")
  30  | 
  31  | //tohavetext()=  //! it will check for exact text / string visible text
  32  | await expect(page.locator("//a[text()='Wikipedia']")).toHaveText("Wikipedia")
  33  | 
  34  | //tohaveScreenshot()=whether the actual screenshot matches the expected screenshot.
  35  | await expect(page).toHaveScreenshot("wiki.png")
  36  | })
  37  | 
  38  | test("non-RetryingAssertion",async({page})=>{
  39  | await page.goto("https://demowebshop.tricentis.com/")
  40  | //tobe=
  41  | let title:string=await page.title()
  42  | expect(title).toBe("Demo Web Shop")
  43  | let url:string= page.url()
  44  | expect(url).toBe("https://demowebshop.tricentis.com/")
  45  | let text=await page.getByRole("link",{name:'Register'}).textContent()
  46  | expect(text).toBe("Register")
  47  | 
  48  | //toMatch
  49  | expect(text).toMatch(/Reg/)
  50  | 
  51  | //tocontain()
  52  | expect(text).toContain("Regist")
  53  | 
  54  | //tobeGreaterthan()
  55  | let count=await page.locator("//a").count();
  56  | expect(count).toBeGreaterThan(50)
  57  | 
  58  | //toBrTruthy
  59  | let status="hi"
  60  | expect(status).toBeTruthy()
  61  | 
  62  | //undefined
  63  | let name="amruta"
  64  | expect(name).toBeUndefined()
  65  | })
  66  | 
  67  | test("negative assertion",async({page})=>{
  68  | await page.goto("https://demowebshop.tricentis.com/")
  69  | 
  70  | //toHaveURL= !only excat match --> not partial match
  71  | await expect(page).not.toHaveURL("https://demowebshop.tricentis.com/")
  72  | 
  73  | //tobe
  74  | let title:string=await page.title()
  75  | expect(title).not.toBe("Demo Web Shop")
  76  | })
  77  | 
  78  | test.only("soft assertion",async({page})=>{
  79  | await page.goto("https://demowebshop.tricentis.com/")
  80  | 
  81  | //toHaveURL= !only excat match --> not partial match
  82  | await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/")
  83  | 
  84  | //toHaveTitle= !only exact title ---> not partial title  
  85  | await expect.soft(page).toHaveTitle("Demo  Shop",{timeout:2000})
  86  | 
  87  | let text=await page.getByRole("link",{name:'Register'}).textContent()
> 88  | expect.soft(text).toBe("Register")
      |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  89  | 
  90  | })
  91  | 
  92  | test.only("custom message",async({page})=>{
  93  | await page.goto("https://demowebshop.tricentis.com/")
  94  | 
  95  | //toHaveURL= !only excat match --> not partial match
  96  | await expect(page,'page url is incorrect').toHaveURL("https://demowebshop.tricentis.com/")
  97  | 
  98  | //toHaveTitle= !only exact title ---> not partial title  
  99  | await expect(page,'page title is incorrect').toHaveTitle("Demo Shop",
  100 |     {timeout:2000})
  101 | 
  102 | let text=await page.getByRole("link",{name:'Register'}).textContent()
  103 | expect(text,'text is not matching').toBe("Register")
  104 | })
```