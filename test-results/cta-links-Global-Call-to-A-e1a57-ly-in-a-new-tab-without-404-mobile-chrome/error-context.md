# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta-links.spec.ts >> Global Call-to-Action Links >> TC-03: "Schedule a Call" card opens Calendly in a new tab without 404
- Location: e2e/cta-links.spec.ts:32:7

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  getByRole('heading', { name: 'Page not found' })
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Page not found' })
    12 × locator resolved to <h1 class="Heading-sc-83581531-0 gCnCED" data-testid="single-column-hero-title">Page not found</h1>
       - unexpected value "visible"

```

```yaml
- heading "Page not found" [level=1]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Global Call-to-Action Links', () => {
  4  |   
  5  |   test.beforeEach(async ({ page }) => {
  6  |     // Go to the homepage before every test
  7  |     await page.goto('/');
  8  |     
  9  |     // If the mobile hamburger menu button is visible (on iPhone/Android), click it to expose nav links
  10 |     const mobileMenuBtn = page.locator('.mobile-toggle');
  11 |     if (await mobileMenuBtn.isVisible()) {
  12 |       await mobileMenuBtn.click();
  13 |     }
  14 |   });
  15 | 
  16 |   test('TC-01: "Talk to the Founder" Nav button scrolls to contact section', async ({ page }) => {
  17 |     // Click the button in the header nav
  18 |     await page.locator('.nav-btn').click();
  19 |     
  20 |     // Assert the URL appended the #contact anchor
  21 |     await expect(page).toHaveURL(/.*#contact/);
  22 |   });
  23 | 
  24 |   test('TC-02: "Talk to the Founder" Hero button scrolls to contact section', async ({ page }) => {
  25 |     // Click the secondary button in the hero section
  26 |     await page.locator('.hero-actions .btn-secondary').click();
  27 |     
  28 |     // Assert the URL appended the #contact anchor
  29 |     await expect(page).toHaveURL(/.*#contact/);
  30 |   });
  31 | 
  32 |   test('TC-03: "Schedule a Call" card opens Calendly in a new tab without 404', async ({ page, context }) => {
  33 |     // Set up a listener for the new tab BEFORE clicking
  34 |     const pagePromise = context.waitForEvent('page');
  35 |     
  36 |     // Click the main contact card
  37 |     await page.getByRole('link', { name: /Schedule a Call/i }).click();
  38 |     
  39 |     // Catch the new tab
  40 |     const newPage = await pagePromise;
  41 |     await newPage.waitForLoadState();
  42 | 
  43 |     // Assert that the Calendly URL is correct
  44 |     await expect(newPage).toHaveURL(/.*calendly.com\/jayaram-educately\/intro-call/);
  45 | 
  46 |     // Assert that Calendly's 404 text is NOT on the screen
> 47 |     await expect(newPage.getByRole('heading', { name: 'Page not found' })).not.toBeVisible();
     |                                                                                ^ Error: expect(locator).not.toBeVisible() failed
  48 |   });
  49 | });
  50 | 
```