# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim.spec.ts >> Add, verify and delete a Leave Type in Leave
- Location: tests\pim.spec.ts:192:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.oxd-input-group').filter({ hasText: 'Name' }).locator('input').first()

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - link [ref=e6] [cursor=pointer]:
      - /url: /
    - combobox [ref=e11]:
      - option "UI" [selected]
      - option "API"
      - option "DataBase"
      - option "UI Integrations"
  - generic [ref=e13]:
    - main [ref=e15]:
      - generic:
        - article:
          - complementary:
            - generic [ref=e16]:
              - complementary [ref=e17]:
                - generic [ref=e18]: Write a script to handle notification popup?
                - generic [ref=e20]:
                  - heading "Browser Notification" [level=1] [ref=e21]
                  - generic [ref=e22]:
                    - paragraph [ref=e23]: Click on the button below to open a browser Notification
                    - button "Notification" [active] [ref=e24] [cursor=pointer]
                    - generic [ref=e25]:
                      - paragraph [ref=e26]: "Important Note:"
                      - paragraph [ref=e27]: Before testing this action, make sure that you are resetting the notification permission for demoapps.qspiders.com
              - article [ref=e28]:
                - paragraph [ref=e30]: Scenarios
                - main [ref=e32]:
                  - complementary [ref=e33] [cursor=pointer]:
                    - paragraph [ref=e34]: Write a script to handle notification popup?
        - generic [ref=e42]:
          - paragraph [ref=e43]: Actions
          - list [ref=e44]:
            - listitem [ref=e45] [cursor=pointer]:
              - link "Default" [ref=e46]:
                - /url: /ui/browserNot?sublist=0
    - complementary [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e52]:
          - img "searchIcon" [ref=e54]
          - textbox "Search..." [ref=e56]
        - list [ref=e59]:
          - listitem [ref=e60] [cursor=pointer]:
            - generic [ref=e61]: Web Elements
          - list [ref=e66]:
            - listitem [ref=e67]:
              - link "Text Field" [ref=e68] [cursor=pointer]:
                - /url: /ui
            - listitem [ref=e71]:
              - link "Button" [ref=e72] [cursor=pointer]:
                - /url: /ui/button
            - listitem [ref=e75]:
              - link "Link" [ref=e76] [cursor=pointer]:
                - /url: /ui/link
            - listitem [ref=e79]:
              - link "Check Box" [ref=e80] [cursor=pointer]:
                - /url: /ui/checkbox
            - listitem [ref=e83]:
              - link "Radio Button" [ref=e84] [cursor=pointer]:
                - /url: /ui/radio
            - listitem [ref=e87]:
              - link "Image" [ref=e88] [cursor=pointer]:
                - /url: /ui/image
            - listitem [ref=e91]:
              - link "Toggle" [ref=e92] [cursor=pointer]:
                - /url: /ui/toggle
            - listitem [ref=e95]:
              - link "Slider" [ref=e96] [cursor=pointer]:
                - /url: /ui/slider
            - listitem [ref=e99]:
              - link "Dropdown" [ref=e100] [cursor=pointer]:
                - /url: /ui/dropdown
            - listitem [ref=e103]:
              - link "Web Table" [ref=e104] [cursor=pointer]:
                - /url: /ui/table
            - listitem [ref=e107]:
              - link "FormValidation" [ref=e108] [cursor=pointer]:
                - /url: /ui/formValidation
            - listitem [ref=e111]:
              - link "Captcha" [ref=e112] [cursor=pointer]:
                - /url: /ui/captcha
            - listitem [ref=e115]:
              - link "Audio" [ref=e116] [cursor=pointer]:
                - /url: /ui/audio
            - listitem [ref=e119]:
              - link "Video" [ref=e120] [cursor=pointer]:
                - /url: /ui/video
          - listitem [ref=e123] [cursor=pointer]:
            - generic [ref=e124]: X Path
          - listitem [ref=e128] [cursor=pointer]:
            - generic [ref=e129]: Popups
          - listitem [ref=e133] [cursor=pointer]:
            - generic [ref=e134]: Date & Time Picker
          - listitem [ref=e138] [cursor=pointer]:
            - generic [ref=e139]: Scroll
          - listitem [ref=e143] [cursor=pointer]:
            - generic [ref=e144]: Synchronization
          - listitem [ref=e148] [cursor=pointer]:
            - generic [ref=e149]: Frames
          - listitem [ref=e153] [cursor=pointer]:
            - generic [ref=e154]: Mouse Actions
          - listitem [ref=e158] [cursor=pointer]:
            - generic [ref=e159]: Keyboard Actions
          - listitem [ref=e163] [cursor=pointer]:
            - generic [ref=e164]: Shadow Root Elements
          - listitem [ref=e168] [cursor=pointer]:
            - generic [ref=e169]: Others
```

# Test source

```ts
  121 |   await page.fill('input[name="firstName"]', updatedFirstName);
  122 |   await page.getByRole('button', { name: 'Save' }).first().click();
  123 | 
  124 |   // Click PIM and search for the employee again
  125 |   await page.click('a:has-text("PIM")');
  126 |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  127 |   await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  128 |   await page.getByRole('button', { name: 'Search' }).click();
  129 | 
  130 |   // Verify the employee now shows the updated First Name
  131 |   await expect(employeeRow).toContainText(updatedFirstName);
  132 | 
  133 |   // Click the trash icon on that row
  134 |   await employeeRow.locator('.bi-trash, button[class*="delete"]').click();
  135 | 
  136 |   // Click Yes, Delete
  137 |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  138 | 
  139 |   // Click the user dropdown and select Logout
  140 |   await page.click('.oxd-userdropdown-tab');
  141 |   await page.click('a:has-text("Logout")');
  142 | });
  143 | 
  144 | test('Add, verify and delete a Job Title in Admin', async ({ page }) => {
  145 | 
  146 |   const jobTitle = `QA Engineer ${Date.now()}`; // unique each run
  147 | 
  148 |   // Open https://opensource-demo.orangehrmlive.com/
  149 |   await page.goto('https://opensource-demo.orangehrmlive.com/');
  150 | 
  151 |   // Enter Admin / admin123 and click Login
  152 |   await page.fill('input[name="username"]', 'Admin');
  153 |   await page.fill('input[name="password"]', 'admin123');
  154 |   await page.click('button[type="submit"]');
  155 | 
  156 |   // Verify the Dashboard page opens
  157 |   await expect(page).toHaveURL(/dashboard/);
  158 | 
  159 |   // Click Admin in the left menu
  160 |   await page.click('a:has-text("Admin")');
  161 | 
  162 |   // Click Job, then select Job Titles
  163 |   await page.locator('.oxd-topbar-body-nav-tab', { hasText: 'Job' }).click();
  164 |   await page.getByRole('menuitem', { name: 'Job Titles' }).click();
  165 | 
  166 |   // Verify the Job Titles list opens
  167 |   await expect(page).toHaveURL(/admin\/viewJobTitleList/);
  168 | 
  169 |   // Click Add
  170 |   await page.getByRole('button', { name: 'Add' }).click();
  171 | 
  172 |   // Enter a unique Job Title and click Save
  173 |   await page.locator('.oxd-input-group', { hasText: 'Job Title' }).locator('input').first().fill(jobTitle);
  174 |   await page.getByRole('button', { name: 'Save' }).click();
  175 | 
  176 |   // Verify the new job title appears in the list
  177 |   await expect(page).toHaveURL(/admin\/viewJobTitleList/, { timeout: 20000 });
  178 |   const row = page.locator('.oxd-table-row').filter({ hasText: jobTitle });
  179 |   await expect(row).toBeVisible();
  180 | 
  181 |   // Click the trash icon on that row
  182 |   await row.locator('.bi-trash').click();
  183 | 
  184 |   // Click Yes, Delete
  185 |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  186 | 
  187 |   // Click the user dropdown and select Logout
  188 |   await page.click('.oxd-userdropdown-tab');
  189 |   await page.click('a:has-text("Logout")');
  190 | });
  191 | 
  192 | test.only('Add, verify and delete a Leave Type in Leave', async ({ page }) => {
  193 | 
  194 |   const leaveType = `Study Leave ${Date.now()}`; // unique each run
  195 | 
  196 |   // Open https://opensource-demo.orangehrmlive.com/
  197 |   await page.goto('https://opensource-demo.orangehrmlive.com/');
  198 | 
  199 |   // Enter Admin / admin123 and click Login
  200 |   await page.fill('input[name="username"]', 'Admin');
  201 |   await page.fill('input[name="password"]', 'admin123');
  202 |   await page.click('button[type="submit"]');
  203 | 
  204 |   // Verify the Dashboard page opens
  205 |   await expect(page).toHaveURL(/dashboard/);
  206 | 
  207 |   // Click Leave in the left menu
  208 |   await page.click('a:has-text("Leave")');
  209 | 
  210 |   // Click Configure, then select Leave Types
  211 |   await page.locator('.oxd-topbar-body-nav-tab', { hasText: 'Configure' }).click();
  212 |   await page.getByRole('menuitem', { name: 'Leave Types' }).click();
  213 | 
  214 |   // Verify the Leave Types list opens
  215 |   await expect(page).toHaveURL(/leave\/leaveTypeList/);
  216 | 
  217 |   // Click Add
  218 |   await page.getByRole('button', { name: 'Add' }).click();
  219 | 
  220 |   // Enter a unique Name and click Save
> 221 |   await page.locator('.oxd-input-group', { hasText: 'Name' }).locator('input').first().fill(leaveType);
      |                                                                                        ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  222 |   await page.getByRole('button', { name: 'Save' }).click();
  223 | 
  224 |   // Verify the new leave type appears in the list
  225 |   await expect(page).toHaveURL(/leave\/leaveTypeList/, { timeout: 20000 });
  226 |   const row = page.locator('.oxd-table-row').filter({ hasText: leaveType });
  227 |   await expect(row).toBeVisible();
  228 | 
  229 |   // Click the trash icon on that row
  230 |   await row.locator('.bi-trash').click();
  231 | 
  232 |   // Click Yes, Delete
  233 |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  234 | 
  235 |   // Verify the leave type no longer appears in the list
  236 |   await expect(page.locator('.oxd-table-row').filter({ hasText: leaveType })).toHaveCount(0);
  237 | 
  238 |   // Click the user dropdown and select Logout
  239 |   await page.click('.oxd-userdropdown-tab');
  240 |   await page.click('a:has-text("Logout")');
  241 | });
```