// @ts-check
import { test, expect } from '@playwright/test';
import { urls } from '../urls/urls';
import { Loginpage, } from '../pages/login';
import { Navigationinventory } from '../pages/navigation';


test('Sauce Demo Automation Testing ', async ({ page }) => {

  const loginPage = new Loginpage(page);
  const navigation = new Navigationinventory(page);

  await loginPage.gotologinpage(urls.Loginpage);
  await loginPage.Login()


  await navigation.gotonavigation(urls.Inventorypage);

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

  await expect(page).toHaveURL(urls.Cartpage);
  await page.locator('#checkout').click();

  await expect(page).toHaveURL(urls.Checkoutpage);


  await page.locator('#first-name').fill("Sagar");
  await page.locator('#last-name').fill("sedhai");
  await page.locator('#postal-code').fill("45852");

  await page.locator("#continue").click();

  await expect(page).toHaveURL(urls.Paymentpage)


  await page.locator("#finish").click();


  await expect(page).toHaveURL(urls.Completepage);


  await page.locator("#back-to-products").click()


});

