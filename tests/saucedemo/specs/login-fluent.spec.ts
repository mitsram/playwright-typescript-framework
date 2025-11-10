import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests - Fluent Pattern Examples', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Verify we're on the inventory page
    await expect(page).toHaveURL(/inventory/);
  });

  test('should display error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    await loginPage.login('invalid_user', 'wrong_password');
    
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('should clear form fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    
    await loginPage.login('test_user', 'test_pass');
    await loginPage.clearForm();
    
    const username = await loginPage.getUsernameValue();
    expect(username).toBe('');
  });

  test('should type username slowly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    await loginPage.typeUsername('standard_user', 100);
    
    const value = await loginPage.getUsernameValue();
    expect(value).toBe('standard_user');
  });

  test('should check button states', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    
    const isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBeTruthy();
    
    await loginPage.hoverLoginButton();
  });

  test('should focus on username field', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await page.goto('https://www.saucedemo.com/');
    
    await loginPage.focusUsername();
    
    // You can verify focus state if needed
  });
});
