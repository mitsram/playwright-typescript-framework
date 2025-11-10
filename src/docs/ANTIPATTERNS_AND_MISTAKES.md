# Anti-Patterns and Common Mistakes

This document highlights common mistakes to avoid when generating test scripts for the three-layer architecture.

---

## ❌ Anti-Pattern 1: Business Logic in Page Objects

### WRONG ❌
```typescript
export class LoginPage extends BasePage {
  public async loginAndVerifySuccess(username: string, password: string): Promise<boolean> {
    await TextBox(this.selectors.username).fill(username);
    await TextBox(this.selectors.password).fill(password);
    await Button(this.selectors.loginBtn).click();
    
    // ❌ Verification logic doesn't belong here
    await this.waitActions.waitForLoadState('networkidle');
    const homePage = new HomePage(this.page);
    return await homePage.isDisplayed();
  }
}
```

### CORRECT ✅
```typescript
// Page Object - Only basic interactions
export class LoginPage extends BasePage {
  public async login(username: string, password: string): Promise<void> {
    await TextBox(this.selectors.username).fill(username);
    await TextBox(this.selectors.password).fill(password);
    await Button(this.selectors.loginBtn).click();
    await this.waitActions.waitForLoadState('networkidle');
  }
}

// Workflow - Business logic and verification
export class AuthWorkflows {
  @step('Login and verify success')
  async loginAndVerify(username: string, password: string): Promise<boolean> {
    await this.loginPage.navigate();
    await this.loginPage.login(username, password);
    return await this.homePage.isDisplayed();
  }
}
```

---

## ❌ Anti-Pattern 2: Using Raw Playwright Locators

### WRONG ❌
```typescript
export class UserFormPage extends BasePage {
  public async fillForm(data: UserData): Promise<void> {
    // ❌ Using raw Playwright locators
    await this.page.locator('#firstName').fill(data.firstName);
    await this.page.locator('#role').selectOption(data.role);
    await this.page.locator('#active').check();
    await this.page.locator('#submit').click();
  }
}
```

### CORRECT ✅
```typescript
export class UserFormPage extends BasePage {
  public async fillForm(data: UserData): Promise<void> {
    // ✅ Using fluent element wrappers
    await TextBox(this.selectors.firstNameField).fill(data.firstName);
    await DropDown(this.selectors.roleDropdown).selectByLabel(data.role);
    await CheckBox(this.selectors.activeCheckbox).check();
    await Button(this.selectors.submitButton).click();
  }
}
```

---

## ❌ Anti-Pattern 3: Test Assertions in Workflows

### WRONG ❌
```typescript
export class UserWorkflows {
  @step('Create user and verify')
  async createUserAndVerify(data: UserData): Promise<void> {
    await this.userPage.navigate();
    await this.userForm.fillForm(data);
    await this.userForm.submitForm();
    
    // ❌ Assertions don't belong in workflows
    const displayedName = await this.userPage.getDisplayedName();
    expect(displayedName).toBe(data.name);
  }
}
```

### CORRECT ✅
```typescript
// Workflow - Return data for verification
export class UserWorkflows {
  @step('Create user')
  async createUser(data: UserData): Promise<string> {
    await this.userPage.navigate();
    await this.userForm.fillForm(data);
    await this.userForm.submitForm();
    return await this.userPage.getCreatedUserId();
  }
  
  @step('Get displayed user data')
  async getDisplayedData(): Promise<UserData> {
    return await this.userPage.getDisplayedUserData();
  }
}

// Test - Assertions here
test('Create user', async ({ webDriver }) => {
  const workflow = new UserWorkflows(webDriver.getPage());
  const userId = await workflow.createUser(testData);
  const displayed = await workflow.getDisplayedData();
  
  // ✅ Assertions in test layer
  expect(userId).toBeTruthy();
  expect(displayed.name).toBe(testData.name);
});
```

---

## ❌ Anti-Pattern 4: Wrong Test Fixtures

### WRONG ❌
```typescript
// ❌ Using Playwright's native fixtures bypasses framework
test.describe('User Tests', () => {
  test('Create user', async ({ page, request }) => {
    const userPage = new UserPage(page);
    await userPage.navigate();
  });
});
```

### CORRECT ✅
```typescript
// ✅ Using framework's custom fixtures
import { test, expect } from '../../../src/core/base/BaseTest';

test.describe('User Tests', () => {
  test('Create user', async ({ webDriver, apiDriver }) => {
    const userPage = new UserPage(webDriver.getPage());
    await userPage.navigate();
  });
});
```

---

## ❌ Anti-Pattern 5: Missing BasePage Extension

### WRONG ❌
```typescript
import { Page } from '@playwright/test';

// ❌ Not extending BasePage
export class LoginPage {
  constructor(private page: Page) {}
  
  async navigate(): Promise<void> {
    await this.page.goto('/login');  // No base URL handling
  }
}
```

### CORRECT ✅
```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';

// ✅ Extend BasePage to get framework features
export class LoginPage extends BasePage {
  protected pageUrl = '/login';  // Framework handles base URL
  
  constructor(page: Page) {
    super(page);
  }
  
  // Inherit: navigate(), logger, waitActions, etc.
}
```

---

## ❌ Anti-Pattern 6: Hardcoded Selectors in Methods

### WRONG ❌
```typescript
export class UserFormPage extends BasePage {
  // ❌ Hardcoded selectors scattered in methods
  public async fillFirstName(value: string): Promise<void> {
    await TextBox('#firstName').fill(value);
  }
  
  public async fillLastName(value: string): Promise<void> {
    await TextBox('#lastName').fill(value);
  }
}
```

### CORRECT ✅
```typescript
export class UserFormPage extends BasePage {
  // ✅ Centralized selector definitions
  private readonly selectors = {
    firstNameField: '#firstName',
    lastNameField: '#lastName',
    emailField: '#email'
  };
  
  public async fillFirstName(value: string): Promise<void> {
    await TextBox(this.selectors.firstNameField).fill(value);
  }
  
  public async fillLastName(value: string): Promise<void> {
    await TextBox(this.selectors.lastNameField).fill(value);
  }
}
```

---

## ❌ Anti-Pattern 7: Forgetting Async/Await

### WRONG ❌
```typescript
export class LoginPage extends BasePage {
  // ❌ Missing async/await
  public login(username: string, password: string): void {
    TextBox(this.selectors.username).fill(username);  // Not awaited!
    Button(this.selectors.loginBtn).click();          // Not awaited!
  }
}
```

### CORRECT ✅
```typescript
export class LoginPage extends BasePage {
  // ✅ Properly async with await
  public async login(username: string, password: string): Promise<void> {
    await TextBox(this.selectors.username).fill(username);
    await TextBox(this.selectors.password).fill(password);
    await Button(this.selectors.loginBtn).click();
  }
}
```

---

## ❌ Anti-Pattern 8: Complex Logic in Single Method

### WRONG ❌
```typescript
export class UserFormPage extends BasePage {
  // ❌ Too much in one method - violates single responsibility
  public async createUserComplete(data: UserData): Promise<string> {
    await this.navigate();
    await TextBox(this.selectors.firstName).fill(data.firstName);
    await TextBox(this.selectors.lastName).fill(data.lastName);
    await DropDown(this.selectors.role).selectByLabel(data.role);
    await Button(this.selectors.submitBtn).click();
    await this.waitActions.waitForUrl(/\/users\/\d+/);
    const url = await this.navigationActions.getCurrentUrl();
    return url.split('/').pop()!;
  }
}
```

### CORRECT ✅
```typescript
// Page Object - Break into focused methods
export class UserFormPage extends BasePage {
  public async fillForm(data: UserData): Promise<void> {
    await TextBox(this.selectors.firstName).fill(data.firstName);
    await TextBox(this.selectors.lastName).fill(data.lastName);
    await DropDown(this.selectors.role).selectByLabel(data.role);
  }
  
  public async submitForm(): Promise<void> {
    await Button(this.selectors.submitBtn).click();
    await this.waitActions.waitForLoadState('networkidle');
  }
}

export class UserViewPage extends BasePage {
  public async getCreatedUserId(): Promise<string> {
    const url = await this.navigationActions.getCurrentUrl();
    return url.split('/').pop()!;
  }
}

// Workflow - Orchestrate page methods
export class UserWorkflows {
  @step('Create user')
  async createUser(data: UserData): Promise<string> {
    await this.formPage.navigate();
    await this.formPage.fillForm(data);
    await this.formPage.submitForm();
    return await this.viewPage.getCreatedUserId();
  }
}
```

---

## ❌ Anti-Pattern 9: No Cleanup Logic

### WRONG ❌
```typescript
test('Create user', async ({ webDriver }) => {
  const workflow = new UserWorkflows(webDriver.getPage());
  
  const userId = await workflow.createUser(testData);
  
  expect(userId).toBeTruthy();
  
  // ❌ No cleanup - leaves test data behind
});
```

### CORRECT ✅
```typescript
test('Create user', async ({ webDriver, apiDriver }) => {
  const workflow = new UserWorkflows(webDriver.getPage(), apiDriver);
  
  const userId = await workflow.createUser(testData);
  
  expect(userId).toBeTruthy();
  
  // ✅ Always clean up test data
  await workflow.cleanup(userId, OperationMethod.API);
});
```

---

## ❌ Anti-Pattern 10: Missing Step Decorators in Workflows

### WRONG ❌
```typescript
export class UserWorkflows {
  // ❌ No @step decorator - poor reporting
  async createUser(data: UserData): Promise<string> {
    await this.userPage.navigate();
    await this.formPage.fillForm(data);
    return await this.viewPage.getCreatedId();
  }
}
```

### CORRECT ✅
```typescript
export class UserWorkflows {
  // ✅ @step decorator for Allure reporting
  @step('Create user with data: {data}')
  async createUser(data: UserData): Promise<string> {
    await this.userPage.navigate();
    await this.formPage.fillForm(data);
    return await this.viewPage.getCreatedId();
  }
  
  @step('Verify user: {userId}')
  async verifyUser(userId: string): Promise<boolean> {
    return await this.viewPage.isUserDisplayed(userId);
  }
}
```

---

## ❌ Anti-Pattern 11: Incorrect Import Paths

### WRONG ❌
```typescript
// ❌ Wrong import paths
import { test } from '@playwright/test';
import { BasePage } from '../../core/base/BasePage';
import { TextBox } from '../../elements/TextField';
```

### CORRECT ✅
```typescript
// ✅ Correct framework imports
import { test, expect } from '../../../src/core/base/BaseTest';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox } from '../../../src/core/elements';
```

---

## ❌ Anti-Pattern 12: Not Using Unique Test Data

### WRONG ❌
```typescript
test('Create user', async ({ webDriver }) => {
  // ❌ Hardcoded data causes conflicts in parallel runs
  const testData = {
    email: 'test@example.com',
    username: 'testuser'
  };
  
  await workflow.createUser(testData);
});
```

### CORRECT ✅
```typescript
test('Create user', async ({ webDriver }) => {
  // ✅ Unique data with timestamp
  const testData = {
    email: `test.${Date.now()}@example.com`,
    username: `testuser_${Date.now()}`
  };
  
  await workflow.createUser(testData);
});
```

---

## ❌ Anti-Pattern 13: Workflows Without Dual-Mode Support

### WRONG ❌
```typescript
export class UserWorkflows {
  // ❌ Only supports UI operations
  @step('Create user')
  async createUser(data: UserData): Promise<string> {
    await this.userPage.navigate();
    await this.formPage.fillForm(data);
    await this.formPage.submitForm();
    return await this.viewPage.getCreatedUserId();
  }
}
```

### CORRECT ✅
```typescript
export class UserWorkflows {
  // ✅ Supports both UI and API
  @step('Create user via {method}')
  async createUser(data: UserData, method: OperationMethod): Promise<string> {
    switch (method) {
      case OperationMethod.UI:
        await this.userPage.navigate();
        await this.formPage.fillForm(data);
        await this.formPage.submitForm();
        return await this.viewPage.getCreatedUserId();
        
      case OperationMethod.API:
        const response = await this.apiContext.post('/users', { data });
        const json = await response.json();
        return json.id;
        
      default:
        throw new Error(`Unsupported method: ${method}`);
    }
  }
}
```

---

## ❌ Anti-Pattern 14: Missing Test Metadata

### WRONG ❌
```typescript
// ❌ No suite, no tags, no organization
test.describe('Tests', () => {
  test('test1', async ({ webDriver }) => {
    // test code
  });
});
```

### CORRECT ✅
```typescript
import { suite, tag } from 'allure-js-commons';

// ✅ Proper suite and tag organization
suite('User Management');

test.describe('User Tests', () => {
  
  test('User_Create_Success', async ({ webDriver }) => {
    tag('Regression');
    tag('TestCaseId:USER-001');
    tag('Priority:High');
    
    // test code
  });
});
```

---

## ❌ Anti-Pattern 15: Not Following AAA Pattern

### WRONG ❌
```typescript
test('Create user', async ({ webDriver, apiDriver }) => {
  // ❌ Mixed arrange, act, assert with no clear structure
  const workflow = new UserWorkflows(webDriver.getPage(), apiDriver);
  const data = { name: 'Test' };
  const userId = await workflow.createUser(data, OperationMethod.UI);
  expect(userId).toBeTruthy();
  const verified = await workflow.verifyUser(userId);
  expect(verified).toBeTruthy();
  await workflow.cleanup(userId, OperationMethod.API);
});
```

### CORRECT ✅
```typescript
test('Create user', async ({ webDriver, apiDriver }) => {
  // Arrange
  const testData = {
    name: `User_${Date.now()}`,
    email: `test.${Date.now()}@example.com`
  };
  const workflow = new UserWorkflows(webDriver.getPage(), apiDriver);
  
  // Act
  const userId = await workflow.createUser(testData, OperationMethod.UI);
  
  // Assert
  expect(userId).toBeTruthy();
  const verified = await workflow.verifyUser(userId);
  expect(verified).toBeTruthy();
  
  // Cleanup
  await workflow.cleanup(userId, OperationMethod.API);
});
```

---

## 🎯 Quick Validation Checklist

Use this checklist to validate generated code:

### Page Objects
- [ ] Extends `BasePage`
- [ ] Has `protected pageUrl` property
- [ ] Uses fluent wrappers (TextBox, Button, etc.)
- [ ] Selectors in `private readonly selectors` object
- [ ] Methods are simple, single-purpose
- [ ] No business logic or assertions
- [ ] All methods are async with proper await

### Workflows
- [ ] Constructor accepts `Page` and `APIRequestContext`
- [ ] Uses `@step()` decorators
- [ ] Supports dual-mode (UI/API) where applicable
- [ ] Returns meaningful data
- [ ] No test assertions
- [ ] Includes cleanup methods

### Tests
- [ ] Uses `{ webDriver, apiDriver }` fixtures
- [ ] Follows AAA pattern
- [ ] Uses `@suite()` and `@tag()` decorators
- [ ] Test names follow `{Entity}_{Action}_{Outcome}` format
- [ ] Includes cleanup logic
- [ ] Uses unique test data
- [ ] Proper assertions with `expect()`

### General
- [ ] Correct import paths
- [ ] All async/await properly used
- [ ] JSDoc comments on public methods
- [ ] TypeScript types properly defined
- [ ] No hardcoded values (use config/env)
