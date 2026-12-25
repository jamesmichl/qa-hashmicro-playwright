import { test, expect } from '@playwright/test';

test('Login, add product to cart, and proceed to checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');

  const product = page.locator('.inventory_item').first();

  await expect(product).toBeVisible();

  const productName = (
    await product.locator('.inventory_item_name').innerText()
  ).trim();

  const productPrice = (
    await product.locator('.inventory_item_price').innerText()
  ).trim();

  await product.getByRole('button', {
    name: 'Add to cart',
    exact: true,
  }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('.title')).toHaveText('Your Cart');

  const cartItem = page.locator('.cart_item');

  await expect(cartItem).toHaveCount(1);

  await expect(
    cartItem.locator('.inventory_item_name')
  ).toHaveText(productName);

  await expect(
    cartItem.locator('.cart_quantity')
  ).toHaveText('1');

  await expect(
    cartItem.locator('.inventory_item_price')
  ).toHaveText(productPrice);

  await page.getByRole('button', {
    name: 'Checkout',
    exact: true,
  }).click();

  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

  await expect(page.locator('.title')).toHaveText(
    'Checkout: Your Information'
  );

  await expect(page.getByPlaceholder('First Name')).toBeVisible();
});