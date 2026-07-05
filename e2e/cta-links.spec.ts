import { test, expect } from '@playwright/test';

test.describe('Global Call-to-Action Links', () => {
  
  test.beforeEach(async ({ page }) => {
    // Go to the homepage before every test
    await page.goto('/');
    
    // If the mobile hamburger menu button is visible (on iPhone/Android), click it to expose nav links
    const mobileMenuBtn = page.locator('.mobile-toggle');
    if (await mobileMenuBtn.isVisible()) {
      await mobileMenuBtn.click();
    }
  });

  test('TC-01: "Talk to the Founder" Nav button scrolls to contact section', async ({ page }) => {
    // Click the button in the header nav
    await page.locator('.nav-btn').click();
    
    // Assert the URL appended the #contact anchor
    await expect(page).toHaveURL(/.*#contact/);
  });

  test('TC-02: "Talk to the Founder" Hero button scrolls to contact section', async ({ page }) => {
    // Click the secondary button in the hero section
    await page.locator('.hero-actions .btn-secondary').click();
    
    // Assert the URL appended the #contact anchor
    await expect(page).toHaveURL(/.*#contact/);
  });

  test('TC-03: "Schedule a Call" card opens Calendly in a new tab without 404', async ({ page, context }) => {
    // Set up a listener for the new tab BEFORE clicking
    const pagePromise = context.waitForEvent('page');
    
    // Click the main contact card
    await page.getByRole('link', { name: /Schedule a Call/i }).click();
    
    // Catch the new tab
    const newPage = await pagePromise;
    await newPage.waitForLoadState();

    // Assert that the Calendly URL is correct
    await expect(newPage).toHaveURL(/.*calendly.com\/jayaram-educately\/intro-call/);

    // Assert that Calendly's 404 text is NOT on the screen
    await expect(newPage.getByRole('heading', { name: 'Page not found' })).not.toBeVisible();
  });
});
