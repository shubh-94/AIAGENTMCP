const { test, expect } = require('@playwright/test');

test('E-commerce flow - Purchase iPhone X', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Login credentials (you might want to move these to environment variables in a real project)
  const username = 'rahulshettyacademy';
  const password = 'learning';

  // Fill in login form
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('#signInBtn');

  // Wait for navigation after login
  await page.waitForURL('**/angularpractice/shop');

  // Wait for products to be visible
  await page.waitForSelector('.card-body');

  // Find iPhone X card and click its Add button
  const cards = page.locator('.card');
  const iphoneCardIndex = await cards.evaluateAll((elements, title) => {
    return elements.findIndex(el => el.querySelector('h4').textContent.includes(title));
  }, 'iphone X');

  await cards.nth(iphoneCardIndex).locator('button').click();

  // Click on Checkout button
  await page.locator('a.nav-link.btn.btn-primary').click();

  // Verify the product in cart
  const cartItems = page.locator('tbody tr');
  await expect(cartItems.locator('td').filter({ hasText: 'iphone X' })).toBeVisible();
  
  // Verify the checkout button is visible
  const checkoutButton = page.locator('button').filter({ hasText: 'Checkout' });
  await expect(checkoutButton).toBeVisible();
});