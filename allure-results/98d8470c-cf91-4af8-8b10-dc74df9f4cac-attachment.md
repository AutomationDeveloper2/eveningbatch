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
Error: expect(locator).toBeVisible() failed

Locator: locator('.oxd-table-row').filter({ hasText: 'Study Leave 1796380733248' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.oxd-table-row').filter({ hasText: 'Study Leave 1796380733248' }) with timeout 5000ms
  - waiting for locator('.oxd-table-row').filter({ hasText: 'Study Leave 1796380733248' })
  - Test timeout of 30000ms exceeded.

```

# Test source

```ts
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
  221 |   await page.locator('.oxd-input-group', { hasText: 'Name' }).locator('input').first().fill(leaveType);
  222 |   await page.getByRole('button', { name: 'Save' }).click();
  223 | 
  224 |   // Verify the new leave type appears in the list
  225 |   await expect(page).toHaveURL(/leave\/leaveTypeList/, { timeout: 20000 });
  226 |   const row = page.locator('.oxd-table-row').filter({ hasText: leaveType });
> 227 |   await expect(row).toBeVisible();
      |                     ^ Error: expect(locator).toBeVisible() failed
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