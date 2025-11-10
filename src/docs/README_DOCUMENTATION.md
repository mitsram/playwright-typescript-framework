# Test Generation Documentation

This directory contains comprehensive prompt engineering documentation for generating Playwright TypeScript test scripts following the three-layer architecture pattern.

---

## 📚 Documentation Index

### 1. **[prompt-generate-test.md](./prompt-generate-test.md)** - Main Reference Guide
**Purpose**: Complete technical reference for the three-layer architecture  
**Use When**: You need detailed code examples, patterns, and framework specifications  
**Contents**:
- Framework architecture overview
- Design principles for each layer
- Complete code structure with examples
- Supporting files and interfaces
- Expected output specifications
- Code quality requirements
- Real-world examples from codebase

**Best For**: 
- Understanding the framework architecture
- Reference while writing code
- Training team members
- Comprehensive pattern examples

---

### 2. **[PROMPT_ENGINEERING_SUMMARY.md](./PROMPT_ENGINEERING_SUMMARY.md)** - Quick Reference
**Purpose**: Condensed guide with essential patterns and rules  
**Use When**: You need quick answers or a refresher on key concepts  
**Contents**:
- Quick architecture diagram
- What goes in each layer (dos and don'ts)
- Fluent element wrapper reference
- Inherited BasePage properties
- Naming conventions
- Common patterns
- Decision tree for code placement
- Validation checklist

**Best For**:
- Quick lookups during coding
- Code reviews
- Onboarding quick reference
- Daily development guidance

---

### 3. **[ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md)** - What NOT to Do
**Purpose**: Common mistakes and how to avoid them  
**Use When**: Debugging issues or reviewing code  
**Contents**:
- 15+ anti-patterns with examples
- Side-by-side wrong vs. correct code
- Common pitfalls explained
- Validation checklists
- Quick fixes for common mistakes

**Best For**:
- Code reviews
- Troubleshooting failing tests
- Learning from common mistakes
- Training on best practices

---

### 4. **[AI_PROMPT_TEMPLATE.md](./AI_PROMPT_TEMPLATE.md)** - AI Code Generation
**Purpose**: Master prompt templates for AI-assisted code generation  
**Use When**: Using ChatGPT, Claude, or other AI to generate test code  
**Contents**:
- Master prompt template
- Input data format examples
- Customization prompts
- Iterative refinement prompts
- Quick command prompts
- Validation prompts
- Advanced pattern requests

**Best For**:
- AI-assisted test generation
- Rapid test creation
- Consistent code generation
- Team scaling

---

## 🎯 Usage Guide by Scenario

### Scenario 1: New to the Framework
**Start Here**: 
1. Read [PROMPT_ENGINEERING_SUMMARY.md](./PROMPT_ENGINEERING_SUMMARY.md) - Get quick overview
2. Review [prompt-generate-test.md](./prompt-generate-test.md) - Deep dive into patterns
3. Check [ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md) - Learn what to avoid

### Scenario 2: Writing Tests Manually
**Start Here**:
1. Use [PROMPT_ENGINEERING_SUMMARY.md](./PROMPT_ENGINEERING_SUMMARY.md) - Quick reference while coding
2. Refer to [prompt-generate-test.md](./prompt-generate-test.md) - For specific code examples
3. Validate with checklist in [ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md)

### Scenario 3: Using AI to Generate Tests
**Start Here**:
1. Open [AI_PROMPT_TEMPLATE.md](./AI_PROMPT_TEMPLATE.md) - Get master prompt
2. Customize prompt with your application details
3. Validate output using [ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md)
4. Refine using iterative prompts

### Scenario 4: Code Review
**Start Here**:
1. Use validation checklist from [ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md)
2. Check patterns against [PROMPT_ENGINEERING_SUMMARY.md](./PROMPT_ENGINEERING_SUMMARY.md)
3. Verify architecture compliance with [prompt-generate-test.md](./prompt-generate-test.md)

### Scenario 5: Troubleshooting
**Start Here**:
1. Check [ANTIPATTERNS_AND_MISTAKES.md](./ANTIPATTERNS_AND_MISTAKES.md) - Find your issue
2. Compare with correct pattern in [PROMPT_ENGINEERING_SUMMARY.md](./PROMPT_ENGINEERING_SUMMARY.md)
3. Review full example in [prompt-generate-test.md](./prompt-generate-test.md)

---

## 🚀 Quick Start Workflow

### Manual Test Creation
```
1. Identify entity and page type
2. Open PROMPT_ENGINEERING_SUMMARY.md for quick reference
3. Create Page Object using pattern
4. Create Workflow using pattern
5. Create Test using pattern
6. Validate with checklist
```

### AI-Assisted Test Creation
```
1. Gather application details (URL, selectors, scenarios)
2. Open AI_PROMPT_TEMPLATE.md
3. Fill in master prompt with your details
4. Generate code with AI
5. Validate output with ANTIPATTERNS_AND_MISTAKES.md
6. Refine if needed using iterative prompts
```

---

## 📖 Document Relationships

```
┌─────────────────────────────────────────────────────────┐
│  AI_PROMPT_TEMPLATE.md                                  │
│  (Use this to generate code with AI)                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ references
                     ▼
┌─────────────────────────────────────────────────────────┐
│  prompt-generate-test.md                                │
│  (Main technical reference with full examples)          │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ summarized in
                     ▼
┌─────────────────────────────────────────────────────────┐
│  PROMPT_ENGINEERING_SUMMARY.md                          │
│  (Quick reference for daily use)                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ mistakes covered in
                     ▼
┌─────────────────────────────────────────────────────────┐
│  ANTIPATTERNS_AND_MISTAKES.md                           │
│  (What NOT to do with corrections)                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🎓 Learning Path

### Week 1: Foundation
- [ ] Read PROMPT_ENGINEERING_SUMMARY.md completely
- [ ] Review examples in prompt-generate-test.md
- [ ] Create your first simple Page Object
- [ ] Create your first simple Test

### Week 2: Workflows & Patterns
- [ ] Read Workflow section in prompt-generate-test.md
- [ ] Create a Workflow with UI/API support
- [ ] Review ANTIPATTERNS_AND_MISTAKES.md
- [ ] Refactor any violations

### Week 3: Advanced Patterns
- [ ] Study complex examples in prompt-generate-test.md
- [ ] Try AI generation with AI_PROMPT_TEMPLATE.md
- [ ] Create a complete feature test suite
- [ ] Conduct code review using checklists

### Week 4: Mastery
- [ ] Train team members using these docs
- [ ] Contribute new patterns
- [ ] Customize AI prompts for your domain
- [ ] Review and improve existing tests

---

## 🔑 Key Concepts Reference

### Three-Layer Architecture
```
TEST LAYER
  ↓ calls
WORKFLOW LAYER
  ↓ calls
PAGE OBJECT LAYER
```

### Core Rules
1. **Page Objects**: Element definitions + basic interactions
2. **Workflows**: Business logic orchestration
3. **Tests**: AAA pattern + assertions + cleanup

### Essential Imports
```typescript
// Tests
import { test, expect } from '../../../src/core/base/BaseTest';

// Page Objects
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, CheckBox, DropDown } from '../../../src/core/elements';

// Workflows
import { step } from 'allure-js-commons';
```

### Fixture Usage
```typescript
test('Test name', async ({ webDriver, apiDriver }) => {
  const page = webDriver.getPage();
  const loginPage = new LoginPage(page);
});
```

---

## 📊 Documentation Metrics

| Document | Size | Complexity | Usage Frequency |
|----------|------|------------|-----------------|
| prompt-generate-test.md | Large | High | Reference |
| PROMPT_ENGINEERING_SUMMARY.md | Medium | Medium | Daily |
| ANTIPATTERNS_AND_MISTAKES.md | Large | Medium | Code Review |
| AI_PROMPT_TEMPLATE.md | Medium | Low | As Needed |

---

## 🤝 Contributing

To add or improve documentation:

1. **New Pattern**: Add to prompt-generate-test.md
2. **Common Mistake**: Add to ANTIPATTERNS_AND_MISTAKES.md
3. **Quick Tip**: Add to PROMPT_ENGINEERING_SUMMARY.md
4. **AI Prompt**: Add to AI_PROMPT_TEMPLATE.md

---

## 📞 Support

For questions or clarifications:
- Review relevant document section
- Check examples in `/tests/examples/`
- Reference framework source code
- Consult with team leads

---

## 🔄 Version History

- **v1.0** (Nov 2025): Initial comprehensive documentation suite
  - Complete three-layer architecture guide
  - AI prompt templates
  - Anti-patterns guide
  - Quick reference summary

---

## 📝 Next Steps

After reviewing this documentation:

1. ✅ Choose your scenario from "Usage Guide by Scenario"
2. ✅ Follow the recommended reading order
3. ✅ Practice with simple examples
4. ✅ Generate your first test suite
5. ✅ Share feedback for improvement

**Happy Testing! 🚀**
