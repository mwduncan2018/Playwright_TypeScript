# Playwright_TypeScript

```
// Run all tests
npx playwright test

// Run with 4 parallel threads
npx playwright test --workers=4

// Run serial
npx playwright test --workers=1

// Run specific test
npx playwright test tests/standard-matching.spec.ts

// Run by test title
npx playwright test -g "Fuzzy Matching"

// Run headed
npx playwright test --headed

// Run specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```
