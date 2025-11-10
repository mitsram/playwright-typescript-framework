# Three-Layer Architecture Visual Guide

This document provides visual representations of the three-layer architecture pattern.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           TEST LAYER                                │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  test.describe('User Tests', () => {                          │  │
│  │    test('User_Create_Success', async ({ webDriver, apiDriver }) {│
│  │      // Arrange - Setup test data                             │  │
│  │      const testData = { name: `User_${Date.now()}` };         │  │
│  │      const workflow = new UserWorkflows(...);                 │  │
│  │                                                                │  │
│  │      // Act - Execute business workflow                       │  │
│  │      const userId = await workflow.createUser(testData);      │  │
│  │                                                                │  │
│  │      // Assert - Verify outcomes                              │  │
│  │      expect(userId).toBeTruthy();                             │  │
│  │                                                                │  │
│  │      // Cleanup - Remove test data                            │  │
│  │      await workflow.cleanup(userId);                          │  │
│  │    });                                                         │  │
│  │  })                                                            │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  Responsibilities:                                                   │
│  • Test case definition with AAA pattern                             │
│  • Test data preparation                                             │
│  • Workflow invocation                                               │
│  • Assertions (expect statements)                                    │
│  • Cleanup orchestration                                             │
│  • Test metadata (@suite, @tag)                                      │
└───────────────────────────────┬───────────────────────────────────────┘
                                │
                                │ calls
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        WORKFLOW LAYER                               │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  export class UserWorkflows {                                 │  │
│  │    private userPage: UserPage;                                │  │
│  │    private userForm: UserFormPage;                            │  │
│  │                                                                │  │
│  │    constructor(page: Page, apiContext: APIRequestContext) {   │  │
│  │      this.userPage = new UserPage(page);                      │  │
│  │      this.userForm = new UserFormPage(page);                  │  │
│  │    }                                                           │  │
│  │                                                                │  │
│  │    @step('Create user via {method}')                          │  │
│  │    async createUser(data: UserData, method: OperationMethod) {│  │
│  │      if (method === OperationMethod.UI) {                     │  │
│  │        await this.userPage.navigate();                        │  │
│  │        await this.userForm.fillForm(data);                    │  │
│  │        await this.userForm.submitForm();                      │  │
│  │        return await this.userPage.getCreatedId();             │  │
│  │      } else {                                                  │  │
│  │        const response = await this.apiContext.post('/users');│  │
│  │        return response.json().id;                             │  │
│  │      }                                                         │  │
│  │    }                                                           │  │
│  │  }                                                             │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  Responsibilities:                                                   │
│  • Business logic orchestration                                      │
│  • Multi-page workflows                                              │
│  • UI/API dual-mode operations                                       │
│  • Data verification                                                 │
│  • Cleanup operations                                                │
│  • Allure reporting (@step decorators)                               │
└───────────────────────────────┬───────────────────────────────────────┘
                                │
                                │ calls
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      PAGE OBJECT LAYER                              │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  export class UserFormPage extends BasePage {                 │  │
│  │    protected pageUrl = '/users/new';                          │  │
│  │                                                                │  │
│  │    private readonly selectors = {                             │  │
│  │      firstNameField: '#firstName',                            │  │
│  │      lastNameField: '#lastName',                              │  │
│  │      submitButton: '#submit-btn'                              │  │
│  │    };                                                          │  │
│  │                                                                │  │
│  │    constructor(page: Page) { super(page); }                   │  │
│  │                                                                │  │
│  │    async fillForm(data: UserData): Promise<void> {            │  │
│  │      await TextBox(this.selectors.firstNameField).fill(...);  │  │
│  │      await TextBox(this.selectors.lastNameField).fill(...);   │  │
│  │    }                                                           │  │
│  │                                                                │  │
│  │    async submitForm(): Promise<void> {                        │  │
│  │      await Button(this.selectors.submitButton).click();       │  │
│  │    }                                                           │  │
│  │  }                                                             │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  Responsibilities:                                                   │
│  • Element selector definitions                                      │
│  • Basic element interactions (fill, click, select)                  │
│  • Element state queries (isVisible, getValue)                       │
│  • Form section groupings                                            │
│  • Simple logging                                                    │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Layer Responsibilities Matrix

| Aspect | Page Object | Workflow | Test |
|--------|-------------|----------|------|
| **Element Selectors** | ✅ Define | ❌ None | ❌ None |
| **Element Interactions** | ✅ Implement | ❌ None | ❌ None |
| **Business Logic** | ❌ None | ✅ Orchestrate | ❌ None |
| **API Calls** | ❌ None | ✅ Execute | ❌ None |
| **Multi-Page Flows** | ❌ None | ✅ Coordinate | ❌ None |
| **Test Data Setup** | ❌ None | ❌ None | ✅ Prepare |
| **Assertions** | ❌ None | ❌ None | ✅ Execute |
| **Cleanup** | ❌ None | ✅ Provide Method | ✅ Call |
| **Reporting** | 📝 Logger | 📊 @step | 🏷️ @suite/@tag |

---

## 🔄 Data Flow Diagram

```
┌─────────────┐
│  TEST FILE  │
└──────┬──────┘
       │
       │ 1. Create test data
       │    { name: "User_123", email: "test@example.com" }
       │
       ▼
┌─────────────────────┐
│  WORKFLOW INSTANCE  │
└──────┬──────────────┘
       │
       │ 2. Pass data to workflow method
       │    workflow.createUser(data, OperationMethod.UI)
       │
       ▼
┌─────────────────────┐
│  PAGE OBJECT 1      │  Navigate to form
│  (UserListPage)     │
└──────┬──────────────┘
       │
       │ 3. Navigate & click New button
       │
       ▼
┌─────────────────────┐
│  PAGE OBJECT 2      │  Fill form
│  (UserFormPage)     │
└──────┬──────────────┘
       │
       │ 4. Fill form fields with data
       │    • TextBox('#firstName').fill(data.name)
       │    • TextBox('#email').fill(data.email)
       │    • Button('#submit').click()
       │
       ▼
┌─────────────────────┐
│  PAGE OBJECT 3      │  Get result
│  (UserViewPage)     │
└──────┬──────────────┘
       │
       │ 5. Extract created user ID
       │    return userId
       │
       ▼
┌─────────────────────┐
│  WORKFLOW           │  Return to workflow
└──────┬──────────────┘
       │
       │ 6. Return userId to test
       │
       ▼
┌─────────────┐
│  TEST FILE  │  Assert & Cleanup
└─────────────┘
       │
       │ 7. Assert userId exists
       │    expect(userId).toBeTruthy()
       │
       │ 8. Cleanup
       │    workflow.cleanup(userId)
```

---

## 🧩 Component Interaction Map

```
Test File
  │
  ├─ Creates Workflow Instance
  │   │
  │   ├─ Workflow creates Page Objects
  │   │    │
  │   │    ├─ Page Object 1 (List/Grid)
  │   │    ├─ Page Object 2 (Form)
  │   │    └─ Page Object 3 (View/Detail)
  │   │
  │   ├─ Workflow orchestrates flow
  │   │    │
  │   │    ├─ Call page1.navigate()
  │   │    ├─ Call page1.clickNew()
  │   │    ├─ Call page2.fillForm(data)
  │   │    ├─ Call page2.submitForm()
  │   │    └─ Call page3.getCreatedId()
  │   │
  │   └─ Returns result to test
  │
  ├─ Test asserts on result
  └─ Test calls cleanup
```

---

## 🎨 Naming Pattern Hierarchy

```
Entity: User
├─ Page Objects
│   ├─ UserListPage.ts
│   │   └─ Methods: navigate(), clickNew(), deleteUser(id)
│   ├─ UserFormPage.ts
│   │   └─ Methods: fillForm(data), submitForm(), clearForm()
│   └─ UserViewPage.ts
│       └─ Methods: getDisplayedData(), getCreatedId()
│
├─ Workflows
│   └─ UserWorkflows.ts
│       └─ Methods: 
│           ├─ createUser(data, method)
│           ├─ updateUser(id, data, method)
│           ├─ deleteUser(id, method)
│           ├─ verifyUser(id, expectedData)
│           └─ cleanup(id, method)
│
└─ Tests
    └─ user.spec.ts
        └─ Test Cases:
            ├─ User_Create_Success
            ├─ User_CreateViaAPI_VerifyInUI
            ├─ User_Update_ReflectsChanges
            └─ User_Delete_RemovesFromList
```

---

## 🔀 Decision Flow: Where Does Code Go?

```
START: I need to write code
  │
  ├─ Is it an element selector definition?
  │   └─ YES → Page Object (selectors object)
  │
  ├─ Is it a single element interaction (click, fill, check)?
  │   └─ YES → Page Object (method)
  │
  ├─ Does it involve multiple pages or complex steps?
  │   └─ YES → Workflow (orchestration method)
  │
  ├─ Does it combine UI and API operations?
  │   └─ YES → Workflow (with OperationMethod switch)
  │
  ├─ Is it an assertion or expect statement?
  │   └─ YES → Test Layer
  │
  ├─ Is it test data generation or setup?
  │   └─ YES → Test Layer (Arrange section)
  │
  ├─ Is it a verification that returns boolean/data?
  │   └─ YES → Workflow (verification method)
  │
  └─ Is it cleanup logic?
      └─ YES → Workflow (cleanup method) + Test calls it
```

---

## 📊 Import Dependencies Graph

```
Test File
  ↓ imports
  ├─ test, expect ← '../../../src/core/base/BaseTest'
  ├─ suite, tag ← 'allure-js-commons'
  └─ Workflow Classes ← '../workflows/*Workflows'
      ↓ imports
      ├─ step ← 'allure-js-commons'
      ├─ Page, APIRequestContext ← '@playwright/test'
      └─ Page Object Classes ← '../pages/*Page'
          ↓ imports
          ├─ Page ← '@playwright/test'
          ├─ BasePage ← '../../../src/core/base/BasePage'
          │    ↓ provides
          │    ├─ page: Page
          │    ├─ elementActions: ElementActions
          │    ├─ waitActions: WaitActions
          │    ├─ navigationActions: NavigationActions
          │    ├─ logger: Logger
          │    └─ configManager: ConfigManager
          │
          └─ Element Wrappers ← '../../../src/core/elements'
               ├─ TextBox
               ├─ Button
               ├─ CheckBox
               ├─ DropDown
               ├─ RadioButton
               ├─ DatePicker
               └─ FileUpload
```

---

## 🎯 Method Signature Patterns

### Page Object Methods
```typescript
// Single element interaction
async fill{FieldName}(value: string): Promise<void>
async click{ButtonName}(): Promise<void>
async select{DropdownName}(option: string): Promise<void>

// Form section
async fill{SectionName}(data: {DataType}): Promise<void>

// State queries
async is{ElementName}Visible(): Promise<boolean>
async is{ElementName}Enabled(): Promise<boolean>
async get{ElementName}Value(): Promise<string>

// Navigation
async navigate(): Promise<void>  // Inherited from BasePage
```

### Workflow Methods
```typescript
// Business operations (CRUD)
@step('Create {entity} via {method}')
async create{Entity}(
  data: {Entity}Data, 
  method: OperationMethod
): Promise<string>

@step('Update {entity} {id}')
async update{Entity}(
  id: string,
  data: {Entity}Data,
  method: OperationMethod
): Promise<void>

@step('Delete {entity} {id}')
async delete{Entity}(
  id: string,
  method: OperationMethod
): Promise<void>

// Verification
@step('Verify {entity} {id}')
async verify{Entity}(
  id: string,
  expected: {Entity}Data
): Promise<boolean>

// Cleanup
@step('Cleanup {entity} {id}')
async cleanup(
  id: string,
  method: OperationMethod
): Promise<void>
```

### Test Methods
```typescript
test('{Entity}_{Action}_{ExpectedOutcome}', async ({ 
  webDriver, 
  apiDriver 
}) => {
  // AAA Pattern
  // Arrange
  // Act
  // Assert
  // Cleanup
});
```

---

## 🚀 Execution Flow Timeline

```
Time →  Test Start                                        Test End
        │                                                 │
        ├─ Arrange (Test Layer)                          │
        │   └─ Create test data                          │
        │   └─ Initialize workflow                       │
        │                                                 │
        ├─ Act (Workflow → Page Objects)                 │
        │   └─ workflow.createUser()                     │
        │       ├─ userListPage.navigate()               │
        │       │   └─ BasePage.navigate()               │
        │       │       └─ navigationActions.goto()      │
        │       │                                         │
        │       ├─ userListPage.clickNew()                │
        │       │   └─ Button('#new-btn').click()        │
        │       │       └─ Wait for navigation           │
        │       │                                         │
        │       ├─ userFormPage.fillForm(data)            │
        │       │   ├─ TextBox('#firstName').fill()      │
        │       │   ├─ TextBox('#lastName').fill()       │
        │       │   └─ DropDown('#role').selectByLabel() │
        │       │                                         │
        │       ├─ userFormPage.submitForm()              │
        │       │   └─ Button('#submit').click()         │
        │       │       └─ waitActions.waitForLoadState()│
        │       │                                         │
        │       └─ userViewPage.getCreatedId()            │
        │           └─ Return user ID                    │
        │                                                 │
        ├─ Assert (Test Layer)                           │
        │   └─ expect(userId).toBeTruthy()               │
        │   └─ expect(verified).toBeTruthy()             │
        │                                                 │
        └─ Cleanup (Test Layer → Workflow)               │
            └─ workflow.cleanup(userId)                  │
                └─ API: DELETE /users/{id}               │
```

---

## 🎨 Color-Coded Responsibility Map

```
🟦 TEST LAYER (Blue)
   └─ Test data, assertions, cleanup orchestration

🟩 WORKFLOW LAYER (Green)
   └─ Business logic, multi-page flows, UI/API switching

🟨 PAGE OBJECT LAYER (Yellow)
   └─ Element definitions, single interactions

🟥 FRAMEWORK LAYER (Red)
   └─ BasePage, element wrappers, fixtures (provided)
```

---

## 📦 File Organization Tree

```
tests/
└── {feature}/
    ├── pages/              🟨 Page Object Layer
    │   ├── {Entity}ListPage.ts
    │   ├── {Entity}FormPage.ts
    │   └── {Entity}ViewPage.ts
    │
    ├── workflows/          🟩 Workflow Layer
    │   └── {Entity}Workflows.ts
    │
    ├── specs/              🟦 Test Layer
    │   └── {entity}.spec.ts
    │
    └── data/               📄 Test Data
        └── test-data.json
```

---

## 🎭 Dual-Mode Operation Pattern

```
Test specifies method
       │
       ├─ OperationMethod.UI
       │   │
       │   └─ Workflow → UI Path
       │       ├─ Navigate to page
       │       ├─ Fill form
       │       ├─ Submit
       │       └─ Get result from UI
       │
       └─ OperationMethod.API
           │
           └─ Workflow → API Path
               ├─ Send HTTP request
               ├─ Validate response
               └─ Return result from JSON

Both paths return same result type
```

---

This visual guide helps understand the three-layer architecture at a glance. Use it as a reference while coding or reviewing.
