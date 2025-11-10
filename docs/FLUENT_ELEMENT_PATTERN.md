# Fluent Pattern Element Helpers - Usage Guide

## Overview

The framework now supports a clean, fluent pattern for element interactions. This eliminates the need for verbose method calls and provides a more intuitive syntax.

## ✨ Key Features

- **Ultra Clean Syntax**: `await TextBox(selector).fill(value)`
- **No Prefix Required**: Direct function calls, no `this.elements.` needed
- **Type-Safe**: Full TypeScript IntelliSense support
- **Consistent Pattern**: Same approach for all element types
- **Auto-Initialized**: Elements automatically get page context from BasePage

## 🚀 Quick Start

### 1. Import Elements in Your Page Object

```typescript
import { TextBox, Button, CheckBox, DropDown, RadioButton, DatePicker, FileUpload } from '../../../src/core/elements';
```

### 2. Use the Clean Syntax

```typescript
// Text Input
await TextBox('#username').fill('john.doe');
await TextBox('#username').clear();
await TextBox('#username').type('text', 50); // with delay
const value = await TextBox('#username').getValue();

// Button
await Button('#submit').click();
await Button('#submit').doubleClick();
await Button('#submit').hover();
const isEnabled = await Button('#submit').isEnabled();

// Checkbox
await CheckBox('#terms').check();
await CheckBox('#terms').uncheck();
await CheckBox('#terms').toggle();
const isChecked = await CheckBox('#terms').isChecked();

// Dropdown
await DropDown('#country').selectByLabel('United States');
await DropDown('#country').selectByValue('us');
await DropDown('#country').selectByIndex(0);
const options = await DropDown('#country').getAllOptions();

// Radio Button
await RadioButton('input[name="gender"][value="male"]').select();
const isSelected = await RadioButton('input[name="gender"][value="male"]').isSelected();

// Date Picker
await DatePicker('#birthdate').selectDate('1990-01-01');
await DatePicker('#birthdate').selectToday();
const date = await DatePicker('#birthdate').getSelectedDate();

// File Upload
await FileUpload('#avatar').uploadFile('./path/to/file.jpg');
await FileUpload('#avatar').clearFiles();
const hasFiles = await FileUpload('#avatar').hasFiles();
```

## 📋 Complete Example

### Login Page

```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button } from '../../../src/core/elements';

export class LoginPage extends BasePage {
  protected pageUrl = '';

  private readonly selectors = {
    usernameField: '#user-name',
    passwordField: '#password',
    loginButton: '#login-button',
    errorMessage: '.error-message-container'
  };

  constructor(page: Page) {
    super(page);
  }

  public async login(username: string, password: string): Promise<void> {
    await TextBox(this.selectors.usernameField).fill(username);
    await TextBox(this.selectors.passwordField).fill(password);
    await Button(this.selectors.loginButton).click();
  }

  public async getErrorMessage(): Promise<string> {
    return await Button(this.selectors.errorMessage).getText();
  }

  public async isErrorDisplayed(): Promise<boolean> {
    return await Button(this.selectors.errorMessage).isVisible();
  }
}
```

### Form Page

```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox, DropDown, RadioButton, DatePicker } from '../../../src/core/elements';

export class UserFormPage extends BasePage {
  protected pageUrl = '/form';

  private readonly selectors = {
    firstName: '#firstName',
    country: '#country',
    gender: 'input[name="gender"][value="male"]',
    terms: '#terms',
    birthDate: '#birthDate',
    submitButton: '#submit'
  };

  constructor(page: Page) {
    super(page);
  }

  public async fillForm(data: any): Promise<void> {
    await TextBox(this.selectors.firstName).fill(data.firstName);
    await DropDown(this.selectors.country).selectByLabel(data.country);
    await RadioButton(this.selectors.gender).select();
    await DatePicker(this.selectors.birthDate).selectDate(data.birthDate);
    await CheckBox(this.selectors.terms).check();
    await Button(this.selectors.submitButton).click();
  }
}
```

## 🎯 Available Methods

### TextBox
- `fill(value)` - Fill text field
- `clear()` - Clear text field
- `type(text, delay)` - Type with delay between characters
- `getValue()` - Get current value
- `pressKey(key)` - Press a key (e.g., 'Enter')
- `focus()` - Focus on field
- `blur()` - Remove focus
- `getAttribute(name)` - Get attribute value
- `isVisible()` - Check visibility

### Button
- `click()` - Click button
- `doubleClick()` - Double click
- `rightClick()` - Right click
- `hover()` - Hover over button
- `forceClick()` - Force click (bypass checks)
- `getText()` - Get button text
- `isEnabled()` - Check if enabled
- `isVisible()` - Check visibility
- `getAttribute(name)` - Get attribute value

### CheckBox
- `check()` - Check checkbox
- `uncheck()` - Uncheck checkbox
- `toggle()` - Toggle state
- `setChecked(boolean)` - Set specific state
- `isChecked()` - Get checked state
- `isVisible()` - Check visibility

### DropDown
- `selectByValue(value)` - Select by value
- `selectByLabel(label)` - Select by visible text
- `selectByIndex(index)` - Select by index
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
- `selectDate(date)` - Select date (format: YYYY-MM-DD)
- `getSelectedDate()` - Get selected date
- `clear()` - Clear date
- `selectToday()` - Select today's date
- `isVisible()` - Check visibility

### FileUpload
- `uploadFile(path)` - Upload file(s)
- `clearFiles()` - Clear uploaded files
- `hasFiles()` - Check if files uploaded
- `isVisible()` - Check visibility

## 🔧 Advanced Options

All methods support optional `IElementOptions`:

```typescript
interface IElementOptions {
  timeout?: number;
  force?: boolean;
  retryOnFailure?: boolean;
  stopOnError?: boolean;
  waitForVisible?: boolean;
  scrollIntoView?: boolean;
}
```

Example:
```typescript
await TextBox('#field').fill('value', { timeout: 10000, retryOnFailure: true });
```

## 🎨 Benefits

1. **Readable**: Code reads like natural language
2. **Clean**: No verbose prefixes or wrappers
3. **Consistent**: Same pattern for all elements
4. **Type-Safe**: Full TypeScript support
5. **Maintainable**: Easy to understand and update
6. **Tested**: Built on existing robust element classes

## 🔄 Migration Guide

### Before (Old Pattern)
```typescript
await this.elementActions.fillTextFieldAsync(selector, value, options);
await this.elementActions.clickButtonAsync(selector, options);
await this.elementActions.checkCheckboxAsync(selector, options);
```

### After (New Fluent Pattern)
```typescript
await TextBox(selector).fill(value);
await Button(selector).click();
await CheckBox(selector).check();
```

## 📝 Notes

- Elements are automatically initialized when `BasePage` is instantiated
- No need to create element instances manually
- The pattern works seamlessly with existing Playwright features
- All error handling and retry logic is preserved

## 🚦 Getting Started

1. Your page objects must extend `BasePage`
2. Import the element helpers you need
3. Use the fluent syntax directly in your methods
4. No additional setup required!

Happy Testing! 🎉
