import {expect, test} from "@playwright/test"
test.beforeEach(async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[type='password']").fill("secret_sauce")
await page.locator(".submit-button").click()
})
test.afterEach(async({page})=>{
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByTestId('logout-sidebar-link').click();
})
test("testcase1",async({page})=>{
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await page.locator("#add-to-cart-sauce-labs-backpack").click()
await page.locator(".shopping_cart_link").click()
await page.locator("#checkout").click()
await page.getByTestId('firstName').fill("amruta")
  await page.getByTestId('lastName').fill('R');
  await page.getByTestId('postalCode').fill('1234567');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText("Thank you for your order!")
})
test("testcase2",async({page})=>{
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await page.locator(".product_sort_container").selectOption({label:'Price (low to high)'})
await page.locator(".btn_inventory").first().click()
})