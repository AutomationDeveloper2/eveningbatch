# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim.spec.ts >> Add, search and delete an employee in PIM
- Location: tests\pim.spec.ts:3:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /pim\/viewPersonalDetails/
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee"

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: John Doe
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Add Employee" [level=6]
- separator
- button "Choose File"
- img "profile picture"
- button ""
- paragraph: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
- text: Employee Full Name*
- textbox "First Name": Jane
- textbox "Middle Name"
- textbox "Last Name": Tester1796202370797
- text: Employee Id
- textbox: "0661"
- separator
- paragraph: Create Login Details
- checkbox
- separator
- paragraph: "* Required"
- button "Cancel"
- button "Save"
- paragraph: OrangeHRM OS 5.9
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- text: 
- paragraph: Success
- paragraph: Successfully Saved
- button "×"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Add, search and delete an employee in PIM', async ({ page }) => {
  4  | 
  5  |   const firstName = 'Jane';
  6  |   const lastName = `Tester${Date.now()}`; // unique each run
  7  | 
  8  |   // Open https://opensource-demo.orangehrmlive.com/
  9  |   await page.goto('https://opensource-demo.orangehrmlive.com/');
  10 | 
  11 |   // Enter Admin / admin123 and click Login
  12 |   await page.fill('input[name="username"]', 'Admin');
  13 |   await page.fill('input[name="password"]', 'admin123');
  14 |   await page.click('button[type="submit"]');
  15 | 
  16 |   // Verify the Dashboard page opens
  17 |   await expect(page).toHaveURL(/dashboard/);
  18 | 
  19 |   // Click PIM in the left menu
  20 |   await page.click('a:has-text("PIM")');
  21 | 
  22 |   // Verify the Employee List page opens
  23 |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  24 | 
  25 |   // Click Add
  26 |   await page.getByRole('button', { name: 'Add' }).first().click();
  27 | 
  28 |   // Enter First Name and Last Name
  29 |   await page.fill('input[name="firstName"]', firstName);
  30 |   await page.fill('input[name="lastName"]', lastName);
  31 | 
  32 |   // Click Save
  33 |   await page.getByRole('button', { name: 'Save' }).click();
  34 | 
  35 |   // Verify the Personal Details page opens
> 36 |   await expect(page).toHaveURL(/pim\/viewPersonalDetails/);
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  37 | 
  38 |   // Click PIM
  39 |   await page.click('a:has-text("PIM")');
  40 | 
  41 |   // Verify the Employee List page opens
  42 |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  43 | 
  44 |   // Type the last name in the Employee Name field and click Search
  45 |   await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  46 |   await page.getByRole('button', { name: 'Search' }).click();
  47 | 
  48 |   // Verify the employee appears in the table
  49 |   const employeeRow = page.locator('.oxd-table-row').filter({ hasText: lastName });
  50 |   await expect(employeeRow).toBeVisible();
  51 | 
  52 |   // Click the trash icon on that row
  53 |   await employeeRow.locator('.bi-trash, button[class*="delete"]').click();
  54 | 
  55 |   // Click Yes, Delete
  56 |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  57 | 
  58 |   // Click the user dropdown and select Logout
  59 |   await page.click('.oxd-userdropdown-tab');
  60 |   await page.click('a:has-text("Logout")');
  61 | });
```