# Fluent Element Interaction Pattern

This framework now supports a clean, fluent interface pattern for element interactions that makes your test code more readable and maintainable.

## Overview

Instead of verbose element actions like:
```typescript
await this.elementActions.fillTextFieldAsync(selector, value, options);
```

You can now use the clean fluent pattern:
```typescript
await TextBox(selector).fill(value);
```

## Quick Start

### 1. Import Element Helpers in Your Page Object

```typescript
import { TextBox, Button, CheckBox, DropDown, RadioButton, DatePicker, FileUpload } from '../../../src/core/elements';
```

### 2. Use the Fluent Pattern

```typescript
// Text input
await TextBox('#username').fill('john.doe');
await TextBox('#username').clear();
await TextBox('#username').type('text', 50); // with delay
const value = await TextBox('#username').getValue();

// Buttons
await Button('#submit').click();
await Button('#submit').doubleClick();
await Button('#submit').hover();
const text = await Button('#submit').getText();
const isEnabled = await Button('#submit').isEnabled();

// Checkboxes
await CheckBox('#terms').check();
await CheckBox('#terms').uncheck();
await CheckBox('#terms').toggle();
const isChecked = await CheckBox('#terms').isChecked();

// Dropdowns
await DropDown('#country').selectByLabel('United States');
await DropDown('#country').selectByValue('us');
await DropDown('#country').selectByIndex(0);
const value = await DropDown('#country').getSelectedValue();
const options = await DropDown('#country').getAllOptions();

// Radio Buttons
await RadioButton('input[name="gender"][value="male"]').select();
const isSelected = await RadioButton('input[name="gender"][value="male"]').isSelected();

// Date Pickers
await DatePicker('#birthdate').selectDate('1990-01-01');
await DatePicker('#birthdate').selectToday();
const date = await DatePicker('#birthdate').getSelectedDate();

// File Upload
await FileUpload('#avatar').uploadFile('./path/to/file.jpg');
await FileUpload('#avatar').uploadFile(['file1.jpg', 'file2.jpg']); // multiple files
await FileUpload('#avatar').clearFiles();
```

## Complete Example

### Page Object (LoginPage.ts)

```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button } from '../../../src/core/elements';

export class LoginPage extends BasePage {
  protected pageUrl = '/login';

  private readonly selectors = {
    usernameField: '#user-name',
    passwordField: '#password',
    loginButton: '#login-button',
    errorMessage: '.error-message-container'
  };

  constructor(page: Page) {
    super(page);
  }

  public async isDisplayed(): Promise<boolean> {
    return await Button(this.selectors.loginButton).isVisible();
  }

  public async login(username: string, password: string): Promise<void> {
    await TextBox(this.selectors.usernameField).fill(username);
    await TextBox(this.selectors.passwordField).fill(password);
    await Button(this.selectors.loginButton).click();
  }

  public async getErrorMessage(): Promise<string> {
    return await Button(this.selectors.errorMessage).getText();
  }

  public async clearForm(): Promise<void> {
    await TextBox(this.selectors.usernameField).clear();
    await TextBox(this.selectors.passwordField).clear();
  }
}
```

### Form Page Example (UserFormPage.ts)

```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox, DropDown, RadioButton, DatePicker, FileUpload } from '../../../src/core/elements';

export class UserFormPage extends BasePage {
  protected pageUrl = '/form';

  private readonly selectors = {
    firstName: '#firstName',
    country: '#country',
    gender: 'input[name="gender"][value="male"]',
    terms: '#terms',
    birthDate: '#birthDate',
    avatar: '#avatar',
    submitButton: '#submit'
  };

  constructor(page: Page) {
    super(page);
  }

  public async isDisplayed(): Promise<boolean> {
    return await Button(this.selectors.submitButton).isVisible();
  }

  public async fillForm(data: any): Promise<void> {
    await TextBox(this.selectors.firstName).fill(data.firstName);
    await DropDown(this.selectors.country).selectByLabel(data.country);
    await RadioButton(this.selectors.gender).select();
    await DatePicker(this.selectors.birthDate).selectDate(data.birthDate);
    await CheckBox(this.selectors.terms).check();
    await FileUpload(this.selectors.avatar).uploadFile(data.avatarPath);
    await Button(this.selectors.submitButton).click();
  }
}
```

### Test Example

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await page.goto('https://www.saucedemo.com/');
  await loginPage.login('standard_user', 'secret_sauce');
  
  await expect(page).toHaveURL(/inventory/);
});
```

## Available Methods

### TextBox
- `fill(value: string)` - Fill text field
- `clear()` - Clear text field
- `type(text: string, delay?: number)` - Type with delay
- `getValue()` - Get current value
- `pressKey(key: string)` - Press a key
- `focus()` - Focus on field
- `blur()` - Remove focus
- `getAttribute(name: string)` - Get attribute
- `isVisible()` - Check visibility

### Button
- `click()` - Click button
- `doubleClick()` - Double click
- `rightClick()` - Right click
- `hover()` - Hover over button
- `forceClick()` - Force click
- `getText()` - Get button text
- `isVisible()` - Check visibility
- `isEnabled()` - Check if enabled
- `getAttribute(name: string)` - Get attribute

### CheckBox
- `check()` - Check checkbox
- `uncheck()` - Uncheck checkbox
- `toggle()` - Toggle state
- `setChecked(value: boolean)` - Set to specific state
- `isChecked()` - Get checked state
- `isVisible()` - Check visibility

### DropDown
- `selectByLabel(label: string)` - Select by visible text
- `selectByValue(value: string)` - Select by value
- `selectByIndex(index: number)` - Select by index
- `getSelectedValue()` - Get selected value
- `getSelectedText()` - Get selected text
- `getAllOptions()` - Get all option texts
- `getAllOptionValues()` - Get all option values
- `isVisible()` - Check visibility

### RadioButton
- `select()` - Select radio button
- `isSelected()` - Check if selected
- `getValue()` - Get value attribute
- `isVisible()` - Check visibility

### DatePicker
- `selectDate(date: string)` - Select date (YYYY-MM-DD)
- `selectToday()` - Select today's date
- `getSelectedDate()` - Get selected date
- `clear()` - Clear date
- `isVisible()` - Check visibility

### FileUpload
- `uploadFile(path: string | string[])` - Upload file(s)
- `clearFiles()` - Clear uploaded files
- `hasFiles()` - Check if files uploaded
- `isVisible()` - Check visibility

## How It Works

1. **Initialization**: When a `BasePage` is instantiated, it calls `initializeElementHelpers(page)` which stores the current page context.

2. **Element Creation**: When you call `TextBox(selector)`, it creates a new `TextField` instance with the stored page context and the provided selector.

3. **Method Chaining**: Each element class extends `BaseElement` which provides common functionality and error handling.

4. **Type Safety**: Full TypeScript support with IntelliSense for all methods and parameters.

## Benefits

✅ **Clean and Readable**: Code reads like natural language  
✅ **Less Boilerplate**: No need to reference `this.elementActions`  
✅ **Type-Safe**: Full TypeScript support  
✅ **Consistent**: Same pattern across all element types  
✅ **Easy to Learn**: Intuitive API  
✅ **Maintainable**: Changes to element logic in one place  

## Migration Guide

### Old Pattern
```typescript
await this.elementActions.fillTextFieldAsync(selector, value, options);
await this.elementActions.clickButtonAsync(selector, options);
await this.elementActions.checkCheckboxAsync(selector, options);
```

### New Pattern
```typescript
await TextBox(selector).fill(value);
await Button(selector).click();
await CheckBox(selector).check();
```

## Advanced Usage

### With Options (Still Supported)
```typescript
await TextBox(selector).fill(value, { timeout: 10000, retryOnFailure: true });
await Button(selector).click({ force: true });
```

### Chaining Operations
```typescript
// Clear and fill
await TextBox('#username').clear();
await TextBox('#username').fill('new_value');

// Check if visible before clicking
if (await Button('#submit').isVisible()) {
  await Button('#submit').click();
}
```

### Using with Page Locators
```typescript
const locator = page.locator('#username');
await TextBox(locator).fill('value');
```

## Best Practices

1. **Import Only What You Need**
   ```typescript
   import { TextBox, Button } from '../../../src/core/elements';
   ```

2. **Define Selectors in Page Objects**
   ```typescript
   private readonly selectors = {
     username: '#user-name',
     password: '#password'
   };
   ```

3. **Keep Methods Focused**
   ```typescript
   public async login(username: string, password: string): Promise<void> {
     await TextBox(this.selectors.username).fill(username);
     await TextBox(this.selectors.password).fill(password);
     await Button(this.selectors.loginButton).click();
   }
   ```

4. **Handle Errors Gracefully**
   ```typescript
   const isVisible = await Button(selector).isVisible({ stopOnError: false });
   if (isVisible) {
     await Button(selector).click();
   }
   ```

## Troubleshooting

### "Element helpers not initialized" Error
Make sure your page class extends `BasePage`:
```typescript
export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page); // This initializes element helpers
  }
}
```

### Type Errors
Make sure you're importing from the correct location:
```typescript
import { TextBox, Button } from '../../../src/core/elements';
```

## Support

For questions or issues with the fluent pattern, please refer to:
- Framework documentation
- Example page objects in `tests/examples/pages/`
- Example tests in `tests/saucedemo/specs/`
