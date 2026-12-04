# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: frames.spec.ts >> nested frame
- Location: tests\frames.spec.ts:31:6

# Error details

```
Error: locator.check: Clicking the checkbox did not change its state
Call log:
  - waiting for locator('//frame[@src=\'frame_3.html\']').contentFrame().locator('//iframe').contentFrame().locator('//span[text()=\'I am a human\']/../../..//div[@class=\'AB7Lab Id5V1\']')
    - locator resolved to <div class="AB7Lab Id5V1">…</div>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - click action done
    - waiting for scheduled navigations to finish
    - navigations have finished

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - iframe [ref=e2]:
    - generic [ref=f1e2]:
      - text: Frame Test Page
      - generic [ref=f1e5]:
        - textbox [ref=f1e6]
        - text: Frame1
  - generic [ref=e3]:
    - iframe [ref=e4]:
      - generic [ref=f2e3]:
        - textbox [ref=f2e4]
        - text: Frame2
    - iframe [active] [ref=e5]:
      - generic [ref=f3e1]:
        - generic [ref=f3e3]:
          - textbox [ref=f3e4]
          - text: Frame3
        - generic [ref=f3e5]:
          - paragraph [ref=f3e6]: "iframe inside frame:"
          - iframe [active] [ref=f3e7]: Loading...
    - iframe [ref=e6]:
      - generic [ref=f4e3]:
        - textbox [ref=f4e4]
        - text: Frame4
  - iframe [ref=e7]:
    - generic [ref=f5e1]:
      - generic [ref=f5e3]:
        - textbox [ref=f5e4]
        - text: Frame5
      - link "https://a9t9.com" [ref=f5e6] [cursor=pointer]:
        - /url: https://a9t9.com
```

# Test source

```ts
  1  | import {expect, test} from "@playwright/test"
  2  | // test("frame",async({page})=>{
  3  | // await page.goto("https://ui.vision/demo/webtest/frames/")
  4  | // await page.locator("[name='mytext1']").fill("aaa")
  5  | // })
  6  | 
  7  | 
  8  | test("single frame",async({page})=>{
  9  | await page.goto("https://ui.vision/demo/webtest/frames/")
  10 | //first way 
  11 | // let frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
  12 | // await frame1!.locator("[name='mytext1']").fill("hello")
  13 | // await page.waitForTimeout(2000)
  14 | 
  15 | //second way 
  16 | // let frame1=page.frameLocator("[src='frame_1.html']")
  17 | // await frame1.locator("[name='mytext1']").fill("hello")
  18 | // await page.waitForTimeout(2000)
  19 | 
  20 | //3 way 
  21 | let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
  22 | await frame1.locator("[name='mytext1']").fill("hello")
  23 | await page.waitForTimeout(2000)
  24 | })
  25 | 
  26 | // test("multiple frame",async({page})=>{
  27 | // await page.goto("https://ui.vision/demo/webtest/frames/")
  28 | // //locate aal the frame and perform action it 
  29 | // })
  30 | 
  31 | test.only("nested frame",async({page})=>{
  32 | await page.goto("https://ui.vision/demo/webtest/frames/")
  33 | let parentframe= page.frameLocator("//frame[@src='frame_3.html']")
  34 | let childframe=parentframe.frameLocator("//iframe")
  35 | let radiobutton=childframe.
  36 | locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
> 37 | await radiobutton.check()
     |                   ^ Error: locator.check: Clicking the checkbox did not change its state
  38 | await page.waitForTimeout(2000)
  39 | await expect(radiobutton).toBeChecked()
  40 | })
  41 | 
```