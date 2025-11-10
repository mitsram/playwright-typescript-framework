# Prompt Engineering Summary for Test Script Generation

## Quick Reference: Three-Layer Architecture

### 🎯 Core Principle
**Strict Separation of Concerns**: Each layer has a single, well-defined responsibility.

```
┌─────────────────────────────────────────────────┐
│  TEST LAYER                                     │
│  - Test cases with AAA pattern                  │
│  - Fixtures: { webDriver, apiDriver }           │
│  - Assertions and cleanup                       │
└─────────────────┬───────────────────────────────┘
                  │ calls
┌─────────────────▼───────────────────────────────┐
│  WORKFLOW LAYER                                 │
│  - Business logic orchestration                 │
│  - UI/API dual-mode operations                  │
│  - @step decorators for reporting               │
└─────────────────┬───────────────────────────────┘
                  │ calls
┌─────────────────▼───────────────────────────────┐
│  PAGE OBJECT LAYER                              │
│  - Element definitions only                     │
│  - Simple interactions (fill, click, select)    │
│  - Fluent element wrappers                      │
└─────────────────────────────────────────────────┘
```

---

## 📋 Layer 1: Page Object Pattern

### What Goes Here
- ✅ Element selector definitions
- ✅ Basic interactions (fill, click, check, select)
- ✅ Element state checks (isVisible, isEnabled, getValue)
- ✅ Form section groupings

### What DOESN'T Go Here
- ❌ Business logic
- ❌ Test assertions
- ❌ Multi-page workflows
- ❌ API calls
- ❌ Test data generation

### Key Implementation Details

```typescript
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox, DropDown } from '../../../src/core/elements';

export class FormPage extends BasePage {
  protected pageUrl = '/path';  // Required
  
  private readonly selectors = {  // Use object for organization
    field1: '#field1',
    submitBtn: '#submit'
  };

  constructor(page: Page) {
    super(page);  // Must call super
  }

  // Use fluent wrappers, NOT raw Playwright locators
  public async fillField1(value: string): Promise<void> {
    await TextBox(this.selectors.field1).fill(value);  // ✅ Correct
    // await this.page.locator('#field1').fill(value);  // ❌ Wrong
  }
}
```

### Fluent Element Wrappers (Framework Provided)
```typescript
TextBox(selector).fill(value)           // Text inputs
TextBox(selector).clear()
TextBox(selector).getValue()

Button(selector).click()                // Buttons
Button(selector).isVisible()
Button(selector).isEnabled()

CheckBox(selector).check()              // Checkboxes
CheckBox(selector).uncheck()
CheckBox(selector).isChecked()

DropDown(selector).selectByLabel(text)  // Dropdowns
DropDown(selector).selectByValue(val)
DropDown(selector).getSelectedValue()

RadioButton(selector).select()          // Radio buttons
DatePicker(selector).selectDate(date)   // Date pickers
FileUpload(selector).uploadFile(path)   // File uploads
```

### BasePage Inherited Properties
```typescript
this.page                    // Playwright Page object
this.logger                  // Logger instance
this.elementActions          // Element action helpers
this.waitActions             // Wait helpers
this.navigationActions       // Navigation helpers
this.configManager           // Config access
```

---

## 📋 Layer 2: Workflow Pattern

### What Goes Here
- ✅ Business logic orchestration
- ✅ Multi-page sequences
- ✅ UI/API dual-mode operations
- ✅ Data verification logic
- ✅ Cleanup operations

### What DOESN'T Go Here
- ❌ Test assertions (use expect in tests)
- ❌ Test data setup (belongs in test layer)
- ❌ Element interactions (delegate to page objects)

### Key Implementation Details

```typescript
import { Page, APIRequestContext } from '@playwright/test';
import { step } from 'allure-js-commons';
import { EntityPage } from '../pages/EntityPage';
import { EntityForm } from '../pages/EntityForm';
import { OperationMethod } from '../enums/OperationMethod';

export class EntityWorkflows {
  private readonly entityPage: EntityPage;
  private readonly entityForm: EntityForm;

  constructor(
    private readonly page: Page,
    private readonly apiContext: APIRequestContext
  ) {
    this.entityPage = new EntityPage(page);
    this.entityForm = new EntityForm(page);
  }

  @step('Create entity via {method}')
  async createEntity(
    data: EntityData,
    method: OperationMethod
  ): Promise<string> {
    switch (method) {
      case OperationMethod.UI:
        await this.entityPage.navigate();
        await this.entityPage.clickNew();
        await this.entityForm.fillForm(data);
        await this.entityForm.submitForm();
        return await this.entityPage.getCreatedId();

      case OperationMethod.API:
        const response = await this.apiContext.post('/entities', { data });
        const json = await response.json();
        return json.id;

      default:
        throw new Error(`Unsupported method: ${method}`);
    }
  }

  @step('Verify entity data')
  async verifyEntity(expected: EntityData): Promise<boolean> {
    const actual = await this.entityPage.getDisplayedData();
    return JSON.stringify(actual) === JSON.stringify(expected);
  }

  @step('Cleanup entity: {id}')
  async cleanup(id: string, method: OperationMethod): Promise<void> {
    if (method === OperationMethod.API) {
      await this.apiContext.delete(`/entities/${id}`);
    } else {
      await this.entityPage.deleteEntity(id);
    }
  }
}
```

---

## 📋 Layer 3: Test Pattern

### What Goes Here
- ✅ Test cases with descriptive names
- ✅ Test data preparation (Arrange)
- ✅ Workflow execution (Act)
- ✅ Assertions (Assert)
- ✅ Cleanup logic
- ✅ Test metadata (@tag, @suite)

### Key Implementation Details

```typescript
import { test, expect } from '../../../src/core/base/BaseTest';
import { suite, tag } from 'allure-js-commons';
import { EntityWorkflows } from '../workflows/EntityWorkflows';
import { OperationMethod } from '../enums/OperationMethod';

suite('Entity Management');

test.describe('Entity Tests', () => {

  test('Entity_CreateViaUI_Success', async ({ webDriver, apiDriver }) => {
    tag('Regression');
    
    // Arrange
    const testData = {
      name: `Entity_${Date.now()}`,
      description: 'Test entity',
      active: true
    };
    const workflow = new EntityWorkflows(webDriver.getPage(), apiDriver);

    // Act
    const entityId = await workflow.createEntity(testData, OperationMethod.UI);

    // Assert
    const isValid = await workflow.verifyEntity(testData);
    expect(isValid).toBeTruthy();
    expect(entityId).toBeTruthy();

    // Cleanup
    await workflow.cleanup(entityId, OperationMethod.API);
  });
});
```

---

## 🔑 Critical Implementation Rules

### 1. Fixtures Usage
```typescript
// ✅ CORRECT
test('Test name', async ({ webDriver, apiDriver }) => {
  const page = webDriver.getPage();  // Get Page object
  const loginPage = new LoginPage(page);
});

// ❌ WRONG - Don't use { page, request }
test('Test name', async ({ page, request }) => {
  // This bypasses framework fixtures
});
```

### 2. Element Wrappers (Not Raw Locators)
```typescript
// ✅ CORRECT - Use fluent wrappers
await TextBox('#username').fill('admin');
await Button('#submit').click();

// ❌ WRONG - Don't use raw Playwright
await page.locator('#username').fill('admin');
await page.locator('#submit').click();
```

### 3. Import Paths
```typescript
// Test files
import { test, expect } from '../../../src/core/base/BaseTest';

// Page objects
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, ... } from '../../../src/core/elements';

// Allure decorators
import { suite, tag } from 'allure-js-commons';
import { step } from 'allure-js-commons';
```

### 4. Async/Await
- **ALL methods** in all three layers must be async
- **ALL element interactions** must be awaited
- Use `Promise<void>` for methods with no return value

### 5. Logging
```typescript
// Page Objects - Use inherited logger
this.logger.info('Filling login form');

// Workflows - Use @step decorator
@step('Login with credentials')
async login(username: string): Promise<void> { }

// Tests - No explicit logging needed (handled by framework)
```

---

## 📦 File Organization

```
tests/
  {feature-name}/
    pages/
      EntityPage.ts           # Page objects
      EntityFormPage.ts
      EntityViewPage.ts
    workflows/
      EntityWorkflows.ts      # Business workflows
    specs/
      entity.spec.ts          # Test cases
    data/
      test-data.json          # Test data files
```

---

## ⚡ Quick Decision Tree

### "Where does this code go?"

**Element selector definition?** → Page Object Layer  
**Click, fill, select action?** → Page Object Layer  
**Multi-step business process?** → Workflow Layer  
**API + UI combination?** → Workflow Layer  
**Test assertion?** → Test Layer  
**Test data generation?** → Test Layer  
**Cleanup?** → Test Layer (calls Workflow)

---

## 🎨 Naming Conventions

### Page Object Methods
- `fill{SectionName}(data)` - Fill a form section
- `submit{Form}()` - Submit a form
- `get{Data}()` - Retrieve data from page
- `is{State}()` - Check element state
- `click{Element}()` - Click an element

### Workflow Methods
- `perform{BusinessFlow}()` - Execute business process
- `create{Entity}()` - Create entity flow
- `verify{Aspect}()` - Verification logic
- `cleanup()` - Cleanup operations

### Test Names
Format: `{Entity}_{Action}_{ExpectedOutcome}`
- `User_CreateWithValidData_Success`
- `Login_WithInvalidCredentials_ShowsError`
- `Product_UpdatePrice_ReflectsInUI`

---

## 🚀 Common Patterns

### Data-Driven Tests
```typescript
const testData = [
  { username: 'user1', expectedResult: 'success' },
  { username: 'user2', expectedResult: 'failure' }
];

testData.forEach((data) => {
  test(`Login for ${data.username}`, async ({ webDriver }) => {
    // Test implementation
  });
});
```

### Parametrized Tests
```typescript
['UI', 'API'].forEach((method) => {
  test(`Create via ${method}`, async ({ webDriver, apiDriver }) => {
    const workflow = new EntityWorkflows(webDriver.getPage(), apiDriver);
    await workflow.createEntity(data, method as OperationMethod);
  });
});
```

### Conditional Element Handling
```typescript
// Optional checkbox
if (userData.active !== undefined) {
  if (userData.active) {
    await CheckBox(selector).check();
  } else {
    await CheckBox(selector).uncheck();
  }
}
```

---

## ✅ Validation Checklist

Before generating code, verify:

- [ ] Page objects extend `BasePage` with `protected pageUrl`
- [ ] Using fluent wrappers (TextBox, Button) not raw locators
- [ ] Selectors defined in `private readonly selectors` object
- [ ] Workflows accept `Page` and `APIRequestContext` in constructor
- [ ] Workflow methods use `@step()` decorator
- [ ] Tests use `{ webDriver, apiDriver }` fixtures
- [ ] Tests follow AAA pattern (Arrange-Act-Assert)
- [ ] All methods are async with proper await
- [ ] Cleanup logic present in tests
- [ ] Test names follow `{Entity}_{Action}_{Outcome}` format
- [ ] Proper import statements for framework components
- [ ] JSDoc comments on public methods
