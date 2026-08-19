// @ts-check
import { test, expect } from '@playwright/test';


test('Sauce Demo Automation Testing ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle("Swag Labs");
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();


  // verify its navigating
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

  // dropdown selection and filter

  await page.locator('[data-test="product-sort-container"]')
    .selectOption('lohi');

  // Verify selected option
  await expect(
    page.locator('[data-test="product-sort-container"]')
  ).toHaveValue('lohi');

  //  add to cart 
  await page.locator("#add-to-cart-sauce-labs-backpack").click();

  // add to cart click

  await page.locator('[ data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
  await page.locator('#checkout').click();

  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");


  await page.locator('#first-name').fill("Sagar");
  await page.locator('#last-name').fill("sedhai");
  await page.locator('#postal-code').fill("45852");

  await page.locator("#continue").click();

  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")


  await page.locator("#finish").click();


  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");


  await page.locator("#back-to-products").click()


});

