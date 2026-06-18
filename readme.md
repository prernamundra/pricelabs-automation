## 🛠️ Tech Stack & Dependencies

- **Automation Engine:** Cypress (v15+)
- **Programming Language:** TypeScript (v6+)
- **Native Events Simulation:** `cypress-real-events` (for viewport-level Chrome DevTools Protocol mouse inputs)

---

## 🏗️ Project Architecture

```
├── cypress
│   ├── e2e
│   │   └── specs
│   │       └── features
│   │           ├── dso.spec.ts            # UI E2E test suite (Single/Bulk, Drag & Drop, Invalid Input)
│   │           └── dsoAPI.spec.ts         # API integration spec suite (Login validations, customization API)
│   ├── fixtures
│   │   ├── dso
│   │   │   ├── dso.interface.ts           # TypeScript type definitions for DSO values
│   │   │   └── dso.json                   # DSO override test data
│   │   └── multiCalendar
│   │       ├── multi_calendar.interface.ts # TypeScript interfaces for Multicalendar
│   │       └── multi_calendar.json        # Listing specific test data (listingId, dates, etc.)
│   ├── libs                               # Business Logic & Utility Wrappers
│   │   ├── dso.lib.ts                     # Helper utilities for DSO actions & validation
│   │   └── multicalendar.lib.ts           # Drag-and-drop logic & clean-up wrappers
│   ├── pageObjects                        # Page Object Model Layer (pure selectors & element getters)
│   │   ├── dso.page.ts                    # DSO Edit Overrides Modal page object
│   │   ├── login.page.ts                  # Portal Login page object
│   │   └── multicalendar.page.ts          # Multicalendar Dashboard grid & view overrides page object
│   ├── reports                            # Mochawesome run-reports
│   └── support
│       ├── commands.ts                    # Custom Cypress commands (cy.login)
│       └── e2e.ts                         # Global configuration & screenshot attachments hook
├── cypress.config.ts                      # Cypress general, E2E, environment & timeout configurations
├── package.json                           # NPM tasks & dependency registration
└── tsconfig.json                          # TypeScript configuration
```

---

## 💎 Framework Key Highlights & Features

### 1. Robust viewport Drag & Drop Simulation
Unlike simple trigger calls which often fail on complex React scheduling views, this framework uses **`cypress-real-events`** to dispatch native browser-level events. Using `.realMouseDown()`, `.realHover()`, and `.realMouseUp()`, it accurately simulates real drag-selection actions over date headers in the multicalendar grid.

### 2. Smart Cleanup / Teardown (`clearOverridesIfPresent`)
To keep specs deterministic and prevent stale configurations from previous runs from causing assertions to fail, a custom clean-up script is run in `beforeEach` and `afterEach` hooks. This helper:
- Opens the **View Overrides** drawer.
- Scans for any active listing-level overrides.
- Explicitly deletes all existing overrides sequentially via the interface, ensuring each test begins on a clean slate.

### 3. Comprehensive Type Safety
All fixtures, test data, and custom structures are mapped to strict **TypeScript interfaces** (`dso.interface.ts`, `multi_calendar.interface.ts`). This guarantees compile-time check validation and autocompletion across spec sheets, helper libraries, and page object classes.

### 4. Advanced API Testing
The `dsoAPI.spec.ts` handles complex network assertions:
- Clears session storage and cookies across subdomains (`app.pricelabs.co` vs `pricelabs.co`) to validate unauthenticated flows.
- Requests specific content negotiation (`Accept: application/json`) to catch clean JSON messages.
- Uses type-safe assertions capable of verifying both serialized text and parsed JSON responses.

---

## 🧪 Test Spec Suites

### 1. UI Calendar Specifications (`dso.spec.ts`)
- **Add Single Date Override:** Open override panel, input a custom price, submit, and verify updates locally.
- **Bulk Date Range updates:** Set override values for a custom range, update existing entries, and assert average price calculations.
- **Mouse Drag Range Selection:** Drag the cursor across multiple date cells to verify date ranges are auto-populated in the modal.
- **Edge cases / Invalid Values:** Try typing invalid strings (like alphabetic characters) or numbers outside the acceptable boundaries (`-75%` to `500%`), asserting that exact validation warnings are rendered.

### 2. API Integration Specifications (`dsoAPI.spec.ts`)
- **Success payload:** Validate standard `200 OK` responses when updating overrides programmatically.
- **Authentication failures:** Assert `401 Unauthorized` responses and matching error bodies when making requests with incorrect credentials.
- **Payload verification:** Confirm that correct parameters are accepted and malformed payloads are rejected.

---

## 🚀 Getting Started & Execution

### Prerequisites
- **Node.js:** version 18.0.0 or higher.

### Installation
Clone the repository, navigate to the directory, and install dependencies:
```bash
npm install
```

### Running the Test Suites

#### 1. Interactive Mode (Cypress App)
Open the runner tool to execute specific files visually in a selected browser:
```bash
npm run cypress:open
```

#### 2. Headless Mode (CLI Run)
Run all specifications headlessly:
```bash
npm run cypress:run
```

#### 3. Complete Test & Report Pipeline
Clear previous runs, execute headlessly, merge JSON assets, and generate a unified Mochawesome report:
```bash
npm test
```
*The compiled HTML report will be generated and saved to `cypress/reports/merged-report.html`.*

### 🔑 Environment Configuration

To run tests against the authenticated portal, create a `cypress.env.json` file in the root of the project with the following configuration syntax:

```json
{
  "user_email": "Useremail",
  "user_password": "Userpassword"
}
```
