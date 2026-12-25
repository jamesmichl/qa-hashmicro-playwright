# SauceDemo Automation Test

QA automation test using Playwright and TypeScript.

## Test Scenario
1. Log in using a valid demo account.
2. Add the first available product to the cart.
3. Open the shopping cart.
4. Verify the product name, quantity, and price.
5. Proceed to checkout and verify the destination page.

## Requirements
- Node.js 22 or newer supported LTS version
- npm
- Internet connection

## Installation
```bash
npm ci
npx playwright install chromium
```

## Run the Test
```bash
npx playwright test tests/saucedemo.spec.ts --project=chromium --headed
```

## View the HTML Report
```bash
npx playwright show-report
```

## Test Result
Successfully executed on Chromium: 1 passed.

## Scope
The test ends on the checkout information page.
It does not complete a purchase.