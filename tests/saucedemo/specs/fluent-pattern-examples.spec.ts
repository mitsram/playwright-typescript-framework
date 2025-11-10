import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UserFormPage } from '../../examples/pages/UserFormPage';

test.describe('Fluent Pattern Examples', () => {

  test('Login - Clean Fluent Syntax', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate();
    
    // Ultra clean syntax - no this.elements, no options
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Verify navigation
    expect(page.url()).toContain('/inventory.html');
  });

  test('Login with individual element interactions', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate();
    
    // Individual field interactions
    await loginPage.typeUsername('standard_user', 100); // Type with delay
    await loginPage.focusUsername(); // Focus on field
    
    const username = await loginPage.getUsernameValue();
    expect(username).toBe('standard_user');
    
    await loginPage.clearForm();
    
    const clearedUsername = await loginPage.getUsernameValue();
    expect(clearedUsername).toBe('');
  });

  test('Login - Error handling', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate();
    await loginPage.login('invalid_user', 'wrong_password');
    
    expect(await loginPage.isErrorDisplayed()).toBeTruthy();
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username and password do not match');
  });

  test('User Form - Complete form filling', async ({ page }) => {
    const formPage = new UserFormPage(page);
    
    await formPage.navigate();
    
    const userData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '555-1234',
      role: 'Admin',
      country: 'United States',
      active: true,
      birthDate: '1990-01-01',
      gender: 'male' as const,
      profilePicture: './tests/fixtures/avatar.jpg'
    };
    
    // Fill entire form with clean syntax
    await formPage.fillUserForm(userData);
    
    // Verify values
    const formValues = await formPage.getFormValues();
    expect(formValues.firstName).toBe('John');
    expect(formValues.lastName).toBe('Doe');
    expect(formValues.email).toBe('john.doe@example.com');
    expect(formValues.isActive).toBeTruthy();
    
    // Submit
    await formPage.submitForm();
  });

  test('User Form - Dropdown interactions', async ({ page }) => {
    const formPage = new UserFormPage(page);
    
    await formPage.navigate();
    
    await formPage.fillUserForm({
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      role: 'User',
      country: 'Canada'
    });
    
    const values = await formPage.getFormValues();
    expect(values.country).toBe('Canada');
  });

  test('User Form - Checkbox and Radio Button', async ({ page }) => {
    const formPage = new UserFormPage(page);
    
    await formPage.navigate();
    
    await formPage.fillUserForm({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      role: 'User',
      country: 'USA',
      active: true,
      gender: 'female'
    });
    
    const values = await formPage.getFormValues();
    expect(values.isActive).toBeTruthy();
    
    const gender = await formPage.getSelectedGender();
    expect(gender).toBe('female');
  });

  test('User Form - Clear fields', async ({ page }) => {
    const formPage = new UserFormPage(page);
    
    await formPage.navigate();
    
    await formPage.fillUserForm({
      firstName: 'Clear',
      lastName: 'Test',
      email: 'clear@example.com',
      role: 'User',
      country: 'USA'
    });
    
    await formPage.clearForm();
    
    const values = await formPage.getFormValues();
    expect(values.firstName).toBe('');
    expect(values.lastName).toBe('');
    expect(values.email).toBe('');
  });

  test('Button state checks', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate();
    
    const isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBeTruthy();
    
    await loginPage.hoverLoginButton();
  });

  test('Form validation - submit button state', async ({ page }) => {
    const formPage = new UserFormPage(page);
    
    await formPage.navigate();
    
    const isEnabled = await formPage.isSubmitEnabled();
    expect(typeof isEnabled).toBe('boolean');
  });
});
