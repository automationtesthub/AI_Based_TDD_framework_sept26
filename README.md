# SauceDemo Playwright TypeScript TDD Framework

A Playwright TypeScript framework for SauceDemo UI flows and JSONPlaceholder API scenarios. It uses Page Object Model, custom fixtures, JSON test data, lifecycle hooks, reusable utilities, and environment-based configuration.

## Technology

- Playwright Test
- TypeScript with strict compiler settings
- Chromium, Firefox, and WebKit
- JSON data-driven testing
- HTML reporting, screenshots, traces, video, and logging

## Folder structure

```text
SauceDemo_Playwright_TDD/
├── src/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   └── LoginPage.ts
│   ├── fixtures/
│   │   └── testFixtures.ts
│   ├── hooks/
│   │   └── testHooks.ts
│   ├── test-data/
│   │   └── loginTestData.json
│   ├── utils/
│   │   ├── ConfigReader.ts
│   │   ├── TestDataReader.ts
│   │   └── Logger.ts
│   └── config/
│       └── environment.ts
├── tests/
│   ├── api/
│   │   └── jsonplaceholder.spec.ts
│   ├── login/
│   │   └── login.spec.ts
│   ├── product/
│   │   └── productListing.spec.ts
│   └── purchase/
│       └── purchase.spec.ts
├── test-results/
├── playwright-report/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Installation

```powershell
npm install
npx playwright install
```

For only the current browser:

```powershell
npx playwright install chromium
```

## Configuration

Copy `.env.example` to `.env` and adjust values as needed:

| Variable | Purpose | Default |
|---|---|---|
| `BASE_URL` | Application base URL | `https://www.saucedemo.com` |
| `HEADLESS` | Run browser in headless mode | `true` |
| `WORKERS` | Parallel workers or percentage | `50%` |
| `RETRIES` | Retry count | `0` |
| `GLOBAL_TIMEOUT_MS` | Test timeout | `300000` |
| `ACTION_TIMEOUT_MS` | Playwright action timeout | `15000` |
| `ASSERT_TIMEOUT_MS` | Assertion timeout | `10000` |

Set `HEADLESS=false` for headed mode or use `npm run test:headed`.

## Test execution

```powershell
npm test
npm run test:headed
npm run test:chrome
npm run test:firefox
npm run test:webkit
npm run test:debug
npm run test:failed
npm run typecheck
npm run test:e2e
```

Run one test or one file:

```powershell
npx playwright test tests/login/login.spec.ts --project=chromium
npx playwright test tests/api/jsonplaceholder.spec.ts
npx playwright test -g "locked-out user" --project=chromium
```

The JSONPlaceholder API suite uses Playwright's API request fixture. Its POST, PUT, and PATCH endpoints simulate writes and do not persist changes.

## Reporting

HTML report:

```powershell
npm run report
```

Screenshots and Playwright artifacts are retained in `test-results/`; HTML output is in `playwright-report/`. Failed tests capture a screenshot, retain video, and collect a trace on first retry.

## Architecture

- `BasePage.ts` contains shared navigation and web-first assertion operations.
- `LoginPage.ts` owns every login locator and login-page action.
- `testFixtures.ts` injects `LoginPage` and `BasePage` into tests.
- `testHooks.ts` logs test lifecycle events and captures failure screenshots.
- `jsonplaceholder.spec.ts` exercises GET, POST, PUT, and PATCH requests against JSONPlaceholder and attaches response bodies to the test report.
- `TestDataReader.ts` loads all login scenarios from JSON.
- `ConfigReader.ts` and `environment.ts` centralize environment configuration.
- `login.spec.ts` contains only test intent and fixture usage; credentials and expected results come from JSON.

## Adding scenarios

1. Add a scenario object to the appropriate array in `src/test-data/loginTestData.json`.
2. Add the scenario to `LoginCredential` or a dedicated UI test where appropriate.
3. Add a single test or reuse the existing data-driven loop in `tests/login/login.spec.ts`.
4. Use fixture-injected page methods instead of locators or direct page objects.

## TDD workflow

Scenarios are modeled as independent data-driven tests first. Login page methods are implemented only to support the test behavior. Strict compilation and browser execution provide fast feedback, followed by refactoring and rerunning the suite.
