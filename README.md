# PriceLabs E2E Automation Framework

A Cypress + TypeScript automation framework built using the **Page Object Model (POM)** pattern to automate and validate core workflows of the **PriceLabs Multicalendar** and **Date-Specific Overrides (DSO)** modules.

## Features

* UI Automation using Cypress
* API Testing with `cy.request()`
* TypeScript-based framework
* Page Object Model (POM) architecture
* Native Drag & Drop support using `cypress-real-events`
* Automated override cleanup for test stability
* Type-safe fixtures and test data
* Mochawesome reporting

## Test Coverage

### UI Tests

* Single Date Override creation
* Bulk Date Range Override updates
* Drag-and-Drop date selection
* Input validation and boundary testing

### API Tests

* Successful DSO updates
* Authentication validation
* Invalid payload scenarios
* Response and status code verification

## Project Structure

```text
cypress
├── e2e/specs/features
├── fixtures
├── libs
├── pageObjects
├── reports
└── support
```

## Installation

```bash
npm install
```

## Execution

Run Cypress UI:

```bash
npm run cypress:open
```

Run all tests:

```bash
npm run cypress:run
```

Generate reports:

```bash
npm test
```

## Environment Setup

Create a `cypress.env.json` file:

```json
{
  "user_email": "your_email",
  "user_password": "your_password"
}
```

## Highlights

* Clean POM architecture
* Reusable utility layer
* Automated test data cleanup
* Strong TypeScript support
* UI and API validation in a single framework

---

**Author:** Prerna Mundra
**Tech Stack:** Cypress • TypeScript • API Testing • Mochawesome • POM
