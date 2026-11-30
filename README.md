# Playwright Automation Testing | Learning & Practice Repository

An evolving hands-on learning repository focused on **Web Automation Testing using Playwright and TypeScript**.

This project documents my journey of learning test automation, implementing practical assignments, exploring Playwright features, and gradually building a strong foundation in automation testing.

The repository will be continuously updated with new concepts, test scenarios, coding exercises, and automation practices as the training progresses.

---

## About the Project

The objective of this repository is to gain practical experience in software test automation using Playwright.

Rather than limiting the learning process to theory, this repository focuses on implementing concepts through hands-on exercises on demo web applications.

It will gradually cover:
- Browser automation and interaction.
- Element identification and locator strategies.
- Functional test scenarios.
- Handling different web elements and browser events.
- Test execution, assertions, and reporting.
- Playwright framework features and automation best practices.

**Project Status:** In Progress | Continuously Updated

---

## Technology Stack

- **Automation Framework:** Playwright
- **Programming Language:** TypeScript
- **Runtime Environment:** Node.js
- **Test Runner:** Playwright Test
- **IDE:** Visual Studio Code
- **Browsers:** Chromium, Firefox, WebKit
- **Version Control:** Git and GitHub

---

## Repository Structure

```text
playwright-automation-practice/
│
├── tests/
│   ├── alerts.spec.ts
│   ├── dropdown.spec.ts
│   ├── frames.spec.ts
│   ├── windows.spec.ts
│   ├── dragdrop.spec.ts
│   └── ...more test files
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

The repository structure and test files will evolve as additional concepts and assignments are introduced.

---

## Learning Modules & Practical Implementation

### Module 1: Playwright Fundamentals and Browser Interactions

Initial hands-on practice covering browser interactions and common web elements.

**Concepts explored:**

- JavaScript Alerts and Dialog Handling
- Dropdown Selection
- Frames and iFrames
- Multiple Browser Tabs and Windows
- Drag and Drop Operations
- Keyboard Actions
- Locators and Element Identification
- Assertions and Validation

**Playwright methods and features explored:**

`page.goto()` | `page.locator()` | `getByRole()` | `selectOption()` | `frameLocator()` | `waitForEvent()` | `dragTo()` | `press()` | `expect()`

### Upcoming Learning Areas

The following modules will be expanded as training progresses.

**Module 2: Web Element Interactions**
- Radio Buttons
- Checkboxes
- Mouse Hover
- Input Fields
- Single and Multiple Select Dropdowns
- Keyboard and Mouse Operations

**Module 3: Advanced Browser Handling**
- Frames and Nested Frames
- Multiple Tabs and Windows
- JavaScript Dialogs
- Web Tables
- Pagination
- Dynamic Web Elements

**Module 4: Playwright Framework Concepts**
- Locators and Locator Strategies
- Assertions and Auto-Waiting
- Hooks and Test Fixtures
- Test Annotations
- Test Configuration
- Browser Contexts and Pages
- Reusable Functions

**Module 5: Advanced Automation Practices**
- Page Object Model (POM)
- Data-Driven Testing
- Parameterized Tests
- API Testing with Playwright
- Test Reports
- Debugging and Trace Viewer
- Cross-Browser Testing
- CI/CD Integration

*These are planned learning areas, not completed implementations. The actual roadmap will evolve with the training.*

---

## Installation and Execution

### Prerequisites

- Node.js
- Visual Studio Code
- Git
- Basic understanding of TypeScript and web technologies

### Setup

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/playwright-automation-practice.git
```

**2. Navigate to the project directory**

```bash
cd playwright-automation-practice
```

**3. Install project dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

### Running Tests

**Run all test cases**

```bash
npx playwright test
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

**Run a specific test file**

```bash
npx playwright test tests/alerts.spec.ts --project=chromium --headed
```

**Run tests in UI mode**

```bash
npx playwright test --ui
```

**View the HTML report**

```bash
npx playwright show-report
```

---

## Learning Approach

Each topic is approached through:

1. Understanding the testing concept.
2. Exploring the relevant Playwright methods.
3. Writing automation scripts.
4. Executing test cases.
5. Validating expected results using assertions.
6. Debugging errors and improving implementation.

---

## Future Scope

As the learning journey progresses, this repository aims to evolve from individual automation exercises into a more structured Playwright automation project incorporating reusable components, maintainable test architecture, and real-world testing practices.

---

## Acknowledgement

This repository is part of my ongoing learning journey in Software Testing and Test Automation.

**Learning. Practising. Implementing. Improving.**