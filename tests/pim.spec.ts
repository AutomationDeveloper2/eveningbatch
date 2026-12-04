import { test, expect } from '@playwright/test';

test('Add, search and delete an employee in PIM', async ({ page }) => {

  const firstName = 'Jane';
  const lastName = `Tester${Date.now()}`; // unique each run

  // Open https://opensource-demo.orangehrmlive.com/
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // Enter Admin / admin123 and click Login
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Verify the Dashboard page opens
  await expect(page).toHaveURL(/dashboard/);

  // Click PIM in the left menu
  await page.click('a:has-text("PIM")');

  // Verify the Employee List page opens
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);

  // Click Add
  await page.getByRole('button', { name: 'Add' }).first().click();

  // Enter First Name and Last Name
  await page.fill('input[name="firstName"]', firstName);
  await page.fill('input[name="lastName"]', lastName);

  // Click Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify the Personal Details page opens (demo site can be slow, so longer timeout)
  await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });

  // Click PIM
  await page.click('a:has-text("PIM")');

  // Verify the Employee List page opens
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);

  // Type the last name in the Employee Name field and click Search
  await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  await page.getByRole('button', { name: 'Search' }).click();

  // Verify the employee appears in the table
  const employeeRow = page.locator('.oxd-table-row').filter({ hasText: lastName });
  await expect(employeeRow).toBeVisible();

  // Click the trash icon on that row
  await employeeRow.locator('.bi-trash, button[class*="delete"]').click();

  // Click Yes, Delete
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  // Click the user dropdown and select Logout
  await page.click('.oxd-userdropdown-tab');
  await page.click('a:has-text("Logout")');
});

test('Add, search, edit and delete an employee in PIM', async ({ page }) => {

  const firstName = 'Jane';
  const updatedFirstName = 'Janet';
  const lastName = `Tester${Date.now()}`; // unique each run

  // Open https://opensource-demo.orangehrmlive.com/
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // Enter Admin / admin123 and click Login
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Verify the Dashboard page opens
  await expect(page).toHaveURL(/dashboard/);

  // Click PIM in the left menu
  await page.click('a:has-text("PIM")');

  // Verify the Employee List page opens
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);

  // Click Add
  await page.getByRole('button', { name: 'Add' }).first().click();

  // Enter First Name and Last Name
  await page.fill('input[name="firstName"]', firstName);
  await page.fill('input[name="lastName"]', lastName);

  // Click Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify the Personal Details page opens (demo site can be slow, so longer timeout)
  await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });

  // Click PIM
  await page.click('a:has-text("PIM")');

  // Verify the Employee List page opens
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);

  // Type the last name in the Employee Name field and click Search
  await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  await page.getByRole('button', { name: 'Search' }).click();

  // Verify the employee appears in the table
  const employeeRow = page.locator('.oxd-table-row').filter({ hasText: lastName });
  await expect(employeeRow).toBeVisible();

  // Click the edit (pencil) icon on that row
  await employeeRow.locator('.bi-pencil-fill').click();

  // Wait for the Personal Details page to finish loading
  await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 20000 });
  await expect(page.locator('.oxd-form-loader')).toHaveCount(0, { timeout: 20000 });

  // Change the First Name and click Save
  await page.fill('input[name="firstName"]', updatedFirstName);
  await page.getByRole('button', { name: 'Save' }).first().click();

  // Click PIM and search for the employee again
  await page.click('a:has-text("PIM")');
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);
  await page.getByPlaceholder('Type for hints...').first().fill(lastName);
  await page.getByRole('button', { name: 'Search' }).click();

  // Verify the employee now shows the updated First Name
  await expect(employeeRow).toContainText(updatedFirstName);

  // Click the trash icon on that row
  await employeeRow.locator('.bi-trash, button[class*="delete"]').click();

  // Click Yes, Delete
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  // Click the user dropdown and select Logout
  await page.click('.oxd-userdropdown-tab');
  await page.click('a:has-text("Logout")');
});

test('Add, verify and delete a Job Title in Admin', async ({ page }) => {

  const jobTitle = `QA Engineer ${Date.now()}`; // unique each run

  // Open https://opensource-demo.orangehrmlive.com/
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // Enter Admin / admin123 and click Login
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Verify the Dashboard page opens
  await expect(page).toHaveURL(/dashboard/);

  // Click Admin in the left menu
  await page.click('a:has-text("Admin")');

  // Click Job, then select Job Titles
  await page.locator('.oxd-topbar-body-nav-tab', { hasText: 'Job' }).click();
  await page.getByRole('menuitem', { name: 'Job Titles' }).click();

  // Verify the Job Titles list opens
  await expect(page).toHaveURL(/admin\/viewJobTitleList/);

  // Click Add
  await page.getByRole('button', { name: 'Add' }).click();

  // Enter a unique Job Title and click Save
  await page.locator('.oxd-input-group', { hasText: 'Job Title' }).locator('input').first().fill(jobTitle);
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify the new job title appears in the list
  await expect(page).toHaveURL(/admin\/viewJobTitleList/, { timeout: 20000 });
  const row = page.locator('.oxd-table-row').filter({ hasText: jobTitle });
  await expect(row).toBeVisible();

  // Click the trash icon on that row
  await row.locator('.bi-trash').click();

  // Click Yes, Delete
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  // Click the user dropdown and select Logout
  await page.click('.oxd-userdropdown-tab');
  await page.click('a:has-text("Logout")');
});

test.only('Add, verify and delete a Leave Type in Leave', async ({ page }) => {

  const leaveType = `Study Leave ${Date.now()}`; // unique each run

  // Open https://opensource-demo.orangehrmlive.com/
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // Enter Admin / admin123 and click Login
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Verify the Dashboard page opens
  await expect(page).toHaveURL(/dashboard/);

  // Click Leave in the left menu
  await page.click('a:has-text("Leave")');

  // Click Configure, then select Leave Types
  await page.locator('.oxd-topbar-body-nav-tab', { hasText: 'Configure' }).click();
  await page.getByRole('menuitem', { name: 'Leave Types' }).click();

  // Verify the Leave Types list opens
  await expect(page).toHaveURL(/leave\/leaveTypeList/);

  // Click Add
  await page.getByRole('button', { name: 'Add' }).click();

  // Enter a unique Name and click Save
  await page.locator('.oxd-input-group', { hasText: 'Name' }).locator('input').first().fill(leaveType);
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify the new leave type appears in the list
  await expect(page).toHaveURL(/leave\/leaveTypeList/, { timeout: 20000 });
  const row = page.locator('.oxd-table-row').filter({ hasText: leaveType });
  await expect(row).toBeVisible();

  // Click the trash icon on that row
  await row.locator('.bi-trash').click();

  // Click Yes, Delete
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  // Verify the leave type no longer appears in the list
  await expect(page.locator('.oxd-table-row').filter({ hasText: leaveType })).toHaveCount(0);

  // Click the user dropdown and select Logout
  await page.click('.oxd-userdropdown-tab');
  await page.click('a:has-text("Logout")');
});