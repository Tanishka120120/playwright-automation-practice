# Playwright Automation Testing | Learning & Practice Repository

A hands-on learning repository documenting my journey of learning **Playwright automation testing using TypeScript**.

This repository contains practical automation scripts, test scenarios, and concepts covered during my training. New topics and assignments will be added as I progress.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** TypeScript
- **IDE:** Visual Studio Code
- **Browser:** Chromium
- **Test Framework:** Playwright Test

## Learning Modules

### Module 1: Browser Interactions and Web Element Handling

Hands-on practice with the following concepts:

| No. | Topic | Concepts Practised |
|---|---|---|
| 1 | JavaScript Alerts | Accepting alerts and handling dialogs |
| 2 | Dropdowns | Selecting options and verifying selected values |
| 3 | Frames / iFrames | Locating and interacting with iframe elements |
| 4 | Multiple Windows / Tabs | Handling new pages and browser contexts |
| 5 | Drag and Drop | Dragging elements and verifying positions |
| 6 | Keyboard Actions | Filling inputs and pressing keyboard keys |
| 7 | Radio Buttons | Selecting and verifying radio button states |
| 8 | Mouse Hovers | Hovering over elements and verifying hidden content |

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
│   ├── keypresses.spec.ts
│   ├── radiobuttons.spec.ts
│   └── hovers.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Running the Tests

Install project dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/hovers.spec.ts --project=chromium --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Upcoming Topics

- Input Fields
- Multiple Select Dropdowns
- Web Tables
- Pagination
- Advanced Locators
- Page Object Model (POM)
- Data-Driven Testing
- API Testing
- CI/CD Integration

## Learning Approach

Each topic is practised through:

- Understanding the concept and its real-world use.
- Writing automation scripts using Playwright and TypeScript.
- Executing test cases and validating expected results.
- Maintaining and updating the repository with completed assignments.

## Current Progress

**Learning in Progress** – This repository will be continuously updated with new automation concepts, practical assignments, and implementations.