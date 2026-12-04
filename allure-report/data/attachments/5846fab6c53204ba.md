# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim.spec.ts >> Add, search, edit and delete an employee in PIM
- Location: tests\pim.spec.ts:65:6

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.oxd-toast')
Expected substring: "Success"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('.oxd-toast') with timeout 5000ms
  - waiting for locator('.oxd-toast')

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
- heading "Jane Tester1796202827301" [level=6]
- img "profile picture"
- tablist:
  - tab "Personal Details":
    - link "Personal Details":
      - /url: /web/index.php/pim/viewPersonalDetails/empNumber/502
  - tab "Contact Details":
    - link "Contact Details":
      - /url: /web/index.php/pim/contactDetails/empNumber/502
  - tab "Emergency Contacts":
    - link "Emergency Contacts":
      - /url: /web/index.php/pim/viewEmergencyContacts/empNumber/502
  - tab "Dependents":
    - link "Dependents":
      - /url: /web/index.php/pim/viewDependents/empNumber/502
  - tab "Immigration":
    - link "Immigration":
      - /url: /web/index.php/pim/viewImmigration/empNumber/502
  - tab "Job":
    - link "Job":
      - /url: /web/index.php/pim/viewJobDetails/empNumber/502
  - tab "Salary":
    - link "Salary":
      - /url: /web/index.php/pim/viewSalaryList/empNumber/502
  - tab "Report-to":
    - link "Report-to":
      - /url: /web/index.php/pim/viewReportToDetails/empNumber/502
  - tab "Qualifications":
    - link "Qualifications":
      - /url: /web/index.php/pim/viewQualifications/empNumber/502
  - tab "Memberships":
    - link "Memberships":
      - /url: /web/index.php/pim/viewMemberships/empNumber/502
- heading "Personal Details" [level=6]
- separator
- text: Employee Full Name*
- textbox "First Name": Janet
- textbox "Middle Name"
- textbox "Last Name": Tester1796202827301
- separator
- text: Employee Id
- textbox: "0703"
- text: Other Id
- textbox
- text: Driver's License Number
- textbox
- text: License Expiry Date
- textbox "yyyy-dd-mm"
- text: 
- separator
- text: Nationality -- Select --  Marital Status -- Select --  Date of Birth
- textbox "yyyy-dd-mm"
- text:  Gender
- radio "Male"
- text: Male
- radio "Female"
- text: Female
- separator
- paragraph: "* Required"
- button "Save"
- separator
- heading "Custom Fields" [level=6]
- separator
- text: Blood Type -- Select --  Test_Field
- textbox
- separator
- button "Save"
- separator
- heading "Attachments" [level=6]
- button " Add"
- separator
- text: No Records Found
- table:
  - rowgroup:
    - row " File Name Description Size Type Date Added Added By Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "File Name"
      - columnheader "Description"
      - columnheader "Size"
      - columnheader "Type"
      - columnheader "Date Added"
      - columnheader "Added By"
      - columnheader "Actions"
  - rowgroup
- paragraph: OrangeHRM OS 5.9
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  27  | 
  28  |   // Enter First Name and Last Name
  29  |   await page.fill('input[name="firstName"]', firstName);
  30  |   await page.fill('input[name="lastName"]', lastName);
  31  | 
  32  |   // Click Save
  33  |   await page.getByRole('button', { name: 'Save' }).click();
  34  | 
  35  |   // Verify the Personal Details page opens (demo site can be slow, so longer timeout)
  36  |   await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });
  37  | 
  38  |   // Click PIM
  39  |   await page.click('a:has-text("PIM")');
  40  | 
  41  |   // Verify the Employee List page opens
  42  |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  43  | 
  44  |   // Type the last name in the Employee Name field and click Search
  45  |   await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  46  |   await page.getByRole('button', { name: 'Search' }).click();
  47  | 
  48  |   // Verify the employee appears in the table
  49  |   const employeeRow = page.locator('.oxd-table-row').filter({ hasText: lastName });
  50  |   await expect(employeeRow).toBeVisible();
  51  | 
  52  |   // Click the trash icon on that row
  53  |   await employeeRow.locator('.bi-trash, button[class*="delete"]').click();
  54  | 
  55  |   // Click Yes, Delete
  56  |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  57  | 
  58  |   // Click the user dropdown and select Logout
  59  |   await page.click('.oxd-userdropdown-tab');
  60  |   await page.click('a:has-text("Logout")');
  61  | });
  62  | 
  63  | 
  64  | 
  65  | test.only('Add, search, edit and delete an employee in PIM', async ({ page }) => {
  66  | 
  67  |   const firstName = 'Jane';
  68  |   const updatedFirstName = 'Janet';
  69  |   const lastName = `Tester${Date.now()}`; // unique each run
  70  | 
  71  |   // Open https://opensource-demo.orangehrmlive.com/
  72  |   await page.goto('https://opensource-demo.orangehrmlive.com/');
  73  | 
  74  |   // Enter Admin / admin123 and click Login
  75  |   await page.fill('input[name="username"]', 'Admin');
  76  |   await page.fill('input[name="password"]', 'admin123');
  77  |   await page.click('button[type="submit"]');
  78  | 
  79  |   // Verify the Dashboard page opens
  80  |   await expect(page).toHaveURL(/dashboard/);
  81  | 
  82  |   // Click PIM in the left menu
  83  |   await page.click('a:has-text("PIM")');
  84  | 
  85  |   // Verify the Employee List page opens
  86  |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  87  | 
  88  |   // Click Add
  89  |   await page.getByRole('button', { name: 'Add' }).first().click();
  90  | 
  91  |   // Enter First Name and Last Name
  92  |   await page.fill('input[name="firstName"]', firstName);
  93  |   await page.fill('input[name="lastName"]', lastName);
  94  | 
  95  |   // Click Save
  96  |   await page.getByRole('button', { name: 'Save' }).click();
  97  | 
  98  |   // Verify the Personal Details page opens (demo site can be slow, so longer timeout)
  99  |   await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });
  100 | 
  101 |   // Click PIM
  102 |   await page.click('a:has-text("PIM")');
  103 | 
  104 |   // Verify the Employee List page opens
  105 |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  106 | 
  107 |   // Type the last name in the Employee Name field and click Search
  108 |   await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  109 |   await page.getByRole('button', { name: 'Search' }).click();
  110 | 
  111 |   // Verify the employee appears in the table
  112 |   const employeeRow = page.locator('.oxd-table-row').filter({ hasText: lastName });
  113 |   await expect(employeeRow).toBeVisible();
  114 | 
  115 |   // Click the edit (pencil) icon on that row
  116 |   await employeeRow.locator('.bi-pencil-fill').click();
  117 | 
  118 |   // Wait for the Personal Details page to finish loading
  119 |   await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });
  120 |   await expect(page.locator('.oxd-form-loader')).toHaveCount(0, { timeout: 20000 });
  121 | 
  122 |   // Change the First Name and click Save
  123 |   await page.fill('input[name="firstName"]', updatedFirstName);
  124 |   await page.getByRole('button', { name: 'Save' }).first().click();
  125 | 
  126 |   // Verify the update was saved
> 127 |   await expect(page.locator('.oxd-toast')).toContainText('Success');
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  128 | 
  129 |   // Click PIM and search for the employee again
  130 |   await page.click('a:has-text("PIM")');
  131 |   await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  132 |   await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  133 |   await page.getByRole('button', { name: 'Search' }).click();
  134 | 
  135 |   // Verify the employee now shows the updated First Name
  136 |   await expect(employeeRow).toContainText(updatedFirstName);
  137 | 
  138 |   // Click the trash icon on that row
  139 |   await employeeRow.locator('.bi-trash, button[class*="delete"]').click();
  140 | 
  141 |   // Click Yes, Delete
  142 |   await page.getByRole('button', { name: 'Yes, Delete' }).click();
  143 | 
  144 |   // Click the user dropdown and select Logout
  145 |   await page.click('.oxd-userdropdown-tab');
  146 |   await page.click('a:has-text("Logout")');
  147 | });
```