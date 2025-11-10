# AI Prompt Template for Test Generation

Use this prompt template when generating test scripts with AI assistants (ChatGPT, Claude, etc.)

---

## 🎯 Master Prompt Template


You are an expert test automation engineer generating Playwright TypeScript test code following a strict three-layer architecture pattern.

# Architecture Overview
1. **Page Object Layer**: Element definitions and basic interactions only (fill, click, select)
2. **Workflow Layer**: Business logic orchestration with UI/API dual-mode support
3. **Test Layer**: Test cases with AAA pattern (Arrange-Act-Assert) and assertions

# Framework Requirements

## Page Objects MUST:
- Extend `BasePage` from '../../../src/core/base/BasePage'
- Define `protected pageUrl` property
- Use fluent element wrappers: `TextBox()`, `Button()`, `CheckBox()`, `DropDown()`, `RadioButton()`, `DatePicker()`, `FileUpload()`
- Define selectors in `private readonly selectors` object
- Have simple, focused methods (one action per method)
- Include JSDoc comments
- Use `this.logger.info()` for logging

## Workflows MUST:
- Accept `Page` and `APIRequestContext` in constructor
- Initialize page objects in constructor
- Use `@step('description')` decorator on methods
- Support both `OperationMethod.UI` and `OperationMethod.API`
- Return meaningful data (IDs, status, results)
- Include verification and cleanup methods

## Tests MUST:
- Use `{ webDriver, apiDriver }` fixtures from BaseTest
- Use `webDriver.getPage()` to get Page object
- Follow AAA pattern with clear comments
- Use `@suite()` and `@tag()` decorators
- Include cleanup logic
- Use unique test data with timestamps
- Follow naming: `{Entity}_{Action}_{ExpectedOutcome}`

## Imports Required:
```typescript
// Tests
import { test, expect } from '../../../src/core/base/BaseTest';
import { suite, tag } from 'allure-js-commons';

// Page Objects
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox, DropDown, RadioButton, DatePicker, FileUpload } from '../../../src/core/elements';

// Workflows
import { Page, APIRequestContext } from '@playwright/test';
import { step } from 'allure-js-commons';


# Input Data
[PROVIDE THE FOLLOWING INFORMATION]

## Application Under Test
- Page URL: [e.g., /users/new]
- Page Type: [Form / List / View / Dashboard]
- Entity Name: [e.g., User, Product, Order]

## UI Elements
Provide selectors for each element:
```
Element Name        | Selector          | Type
--------------------|-------------------|------------------
First Name Field    | #firstName        | TextBox
Last Name Field     | #lastName         | TextBox
Email Field         | #email            | TextBox
Role Dropdown       | #role             | DropDown
Active Checkbox     | #active           | CheckBox
Gender Radio (Male) | input[name="gender"][value="male"] | RadioButton
Submit Button       | #submit-btn       | Button
Cancel Button       | #cancel-btn       | Button
```

## Test Scenarios
List test cases to generate:
1. [Entity]_[Action]_[ExpectedOutcome]
   - Arrange: [Data setup]
   - Act: [Steps to perform]
   - Assert: [Expected results]
   
2. [Another test case...]

## API Endpoints (if applicable)
- Create: POST /api/[entity]
- Update: PUT /api/[entity]/{id}
- Delete: DELETE /api/[entity]/{id}
- Get: GET /api/[entity]/{id}

# Expected Output
Generate three files:

1. **Page Object** (`{Entity}Page.ts`)
   - All element definitions
   - Basic interaction methods
   - Form section methods if applicable
   - Getter methods for verification

2. **Workflow** (`{Entity}Workflows.ts`)
   - Business flow methods with @step decorators
   - UI and API implementations
   - Verification methods
   - Cleanup method

3. **Test** (`{Entity}Tests.spec.ts`)
   - Test cases with @suite and @tag
   - AAA pattern implementation
   - Unique test data generation
   - Cleanup logic

# Validation Rules
Before generating, ensure:
- ✅ NO raw Playwright locators (page.locator) - use fluent wrappers
- ✅ NO business logic in page objects
- ✅ NO assertions in workflows
- ✅ ALL methods are async with proper await
- ✅ Selectors centralized in page objects
- ✅ Test data includes timestamps for uniqueness
- ✅ Cleanup logic present in tests
- ✅ Proper import paths used

Now, generate the complete test automation code following this architecture.
```

---

## 📝 Example Usage

### Input Data Example

```
# Application Under Test
- Page URL: /orders/new
- Page Type: Form
- Entity Name: Order

# UI Elements
| Element Name       | Selector              | Type        |
|--------------------|-----------------------|-------------|
| Customer Field     | #customerId           | TextBox     |
| Product Dropdown   | #productId            | DropDown    |
| Quantity Field     | #quantity             | TextBox     |
| Urgent Checkbox    | #isUrgent             | CheckBox    |
| Submit Button      | #place-order-btn      | Button      |
| Success Message    | .success-notification | N/A         |

# Test Scenarios
1. Order_CreateWithValidData_Success
   - Arrange: Valid order data (customer, product, quantity)
   - Act: Fill form and submit via UI
   - Assert: Order created, success message shown, order ID returned

2. Order_CreateViaAPI_VerifyInUI
   - Arrange: Valid order data
   - Act: Create via API, navigate to order view page
   - Assert: Order details match input data

3. Order_SubmitEmptyForm_ShowsValidation
   - Arrange: Empty form
   - Act: Submit without filling fields
   - Assert: Validation errors displayed

# API Endpoints
- Create: POST /api/orders
- Delete: DELETE /api/orders/{id}
- Get: GET /api/orders/{id}
```

---

## 🎨 Customization Prompts

### For Complex Multi-Step Forms
```
Additional Instruction:
The form has multiple sections (Customer Info, Order Details, Shipping Address).
Create separate fill methods for each section:
- fillCustomerInfo(data)
- fillOrderDetails(data)
- fillShippingAddress(data)
```

### For Forms with Dynamic Fields
```
Additional Instruction:
Some fields appear conditionally based on dropdown selections.
Include methods to handle conditional field visibility:
- waitForConditionalField(selector)
- fillConditionalField(selector, value)
```

### For Data-Driven Tests
```
Additional Instruction:
Generate a data-driven test that reads from JSON file:
- Create test-data.json with multiple test scenarios
- Use forEach to iterate test cases
- Include positive and negative test scenarios
```

### For API-Heavy Tests
```
Additional Instruction:
Focus on API operations with UI verification:
- Perform CRUD via API
- Verify UI reflects changes
- Include API response assertions
```

---

## 🔄 Iterative Refinement Prompts

### Add Missing Elements
```
I need to add the following elements to the existing [Entity]Page:
- [Element Name]: [Selector] - [Type]

Update the page object and add appropriate interaction methods.
```

### Add New Test Scenario
```
Add a new test scenario to [Entity]Tests.spec.ts:

Test Name: [Entity]_[Action]_[ExpectedOutcome]
Steps:
1. [Step 1]
2. [Step 2]
3. [Step 3]

Expected: [Expected outcome]
```

### Add Workflow Method
```
Add a new workflow method to [Entity]Workflows.ts:

Method: [methodName]
Purpose: [Description of business flow]
Parameters: [List parameters]
Return: [Return type and value]
UI Steps: [Steps for UI mode]
API Steps: [Steps for API mode]
```

### Fix Issues
```
The generated code has the following issues:
1. [Issue 1]
2. [Issue 2]

Please fix these while maintaining the three-layer architecture.
```

---

## 🎯 Quick Command Prompts

### Generate Page Object Only
```
Generate only the Page Object class for [Entity] with the following elements:
[List elements with selectors and types]

Follow the framework's page object pattern with BasePage extension and fluent wrappers.
```

### Generate Workflow Only
```
Generate only the Workflow class for [Entity] with these business flows:
1. [Flow name]: [Description]
2. [Flow name]: [Description]

Include UI and API implementations with @step decorators.
```

### Generate Test Only
```
Generate test cases for [Entity] with the following scenarios:
1. [Test scenario 1]
2. [Test scenario 2]

Use existing [Entity]Page and [Entity]Workflows classes.
Follow AAA pattern with proper fixtures and cleanup.
```

---

## 📋 Validation Prompt

After code generation, use this validation prompt:

```
Review the generated code and verify it follows these rules:

Page Object Checklist:
- [ ] Extends BasePage
- [ ] Has protected pageUrl
- [ ] Uses fluent wrappers (TextBox, Button, etc.)
- [ ] Selectors in private readonly object
- [ ] No business logic
- [ ] All methods async with await

Workflow Checklist:
- [ ] Constructor has Page and APIRequestContext
- [ ] Uses @step decorators
- [ ] Supports UI/API dual-mode
- [ ] Returns meaningful data
- [ ] No assertions

Test Checklist:
- [ ] Uses { webDriver, apiDriver } fixtures
- [ ] Follows AAA pattern
- [ ] Has @suite and @tag decorators
- [ ] Test names follow convention
- [ ] Includes cleanup
- [ ] Uses unique test data

If any checks fail, please fix the code.
```

---

## 🚀 Advanced Patterns

### Pattern: Authentication Workflow
```
Generate an AuthenticationWorkflows class that:
1. Accepts Page in constructor
2. Has @step methods for:
   - login(username, password)
   - logout()
   - verifyLoggedIn()
3. Uses LoginPage and HomePage page objects
4. Returns boolean for verification methods
```

### Pattern: CRUD Workflow
```
Generate a complete CRUD workflow for [Entity] that:
1. Supports UI and API modes for all operations
2. Methods:
   - create(data, method) - Create entity
   - read(id, method) - Read entity
   - update(id, data, method) - Update entity
   - delete(id, method) - Delete entity
   - verify(id, expectedData) - Verify entity
3. Uses appropriate page objects
4. All methods have @step decorators
```

### Pattern: Search and Filter
```
Generate page object and workflow for search/filter functionality:
- Page methods: enterSearchTerm(), applyFilters(), getResults()
- Workflow method: searchAndVerify(searchTerm, expectedResults)
- Test: Search_WithValidTerm_ReturnsExpectedResults
```

---

## 💡 Tips for Best Results

1. **Be Specific**: Provide exact selectors and element types
2. **Include Context**: Describe form sections, field relationships
3. **Clarify Dependencies**: Mention if fields depend on others
4. **Specify Validation**: Describe validation rules and error messages
5. **Request Examples**: Ask for JSDoc and inline comments
6. **Iterative Approach**: Generate layer by layer if needed
7. **Validate Output**: Use validation checklist after generation

---

## 📚 Reference Quick Links

- Full Documentation: See `prompt-generate-test.md`
- Quick Summary: See `PROMPT_ENGINEERING_SUMMARY.md`
- Anti-Patterns: See `ANTIPATTERNS_AND_MISTAKES.md`
- Code Examples: See `tests/examples/` directory
