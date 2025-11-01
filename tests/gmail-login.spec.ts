import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

test.describe('Gmail Login Automation', () => {
  test('should successfully login to Gmail', async ({ page }) => {
    // Get credentials from environment variables
    const email = process.env.GMAIL_EMAIL;
    const password = process.env.GMAIL_PASSWORD;

    if (!email || !password) {
      throw new Error('GMAIL_EMAIL and GMAIL_PASSWORD must be set in .env file');
    }

    // Navigate to Gmail
    await page.goto('https://mail.google.com');

    // Wait for the email input field to be visible
    await page.waitForSelector('input[type="email"]', { timeout: 10000 });

    // Enter email address
    await page.fill('input[type="email"]', email);

    // Click the "Next" button
    await page.click('button:has-text("Next"), #identifierNext');

    // Wait for password field to be visible
    await page.waitForSelector('input[type="password"]', { timeout: 10000 });

    // Enter password
    await page.fill('input[type="password"]', password);

    // Click the "Next" button to submit password
    await page.click('button:has-text("Next"), #passwordNext');

    // Wait for navigation to complete and Gmail to load
    // This could take a while depending on account settings (2FA, etc.)
    await page.waitForLoadState('networkidle', { timeout: 30000 });

    // Assert successful login by checking for Gmail-specific elements
    // Multiple assertions to ensure we're truly logged in

    // Option 1: Check for the compose button
    const composeButton = page.locator('div[role="button"]:has-text("Compose"), button:has-text("Compose")');

    // Option 2: Check for the Gmail logo/title
    const gmailLogo = page.locator('[aria-label*="Gmail"], [title*="Gmail"]');

    // Option 3: Check for inbox text/label
    const inboxLabel = page.locator('[aria-label*="Inbox"], [title*="Inbox"], text=Inbox').first();

    // Wait for at least one of these elements to be visible
    try {
      await Promise.race([
        composeButton.waitFor({ state: 'visible', timeout: 15000 }),
        inboxLabel.waitFor({ state: 'visible', timeout: 15000 }),
        gmailLogo.waitFor({ state: 'visible', timeout: 15000 })
      ]);
    } catch (error) {
      // Take a screenshot for debugging if login fails
      await page.screenshot({ path: 'screenshots/login-failed.png', fullPage: true });
      throw new Error('Failed to verify successful login - Gmail interface not detected');
    }

    // Verify we're on the Gmail domain
    expect(page.url()).toContain('mail.google.com');

    // Additional assertion: URL should not contain the sign-in page
    expect(page.url()).not.toContain('accounts.google.com/signin');

    // Assert that at least one of our key elements is visible
    const isComposeVisible = await composeButton.isVisible().catch(() => false);
    const isInboxVisible = await inboxLabel.isVisible().catch(() => false);
    const isLogoVisible = await gmailLogo.isVisible().catch(() => false);

    expect(isComposeVisible || isInboxVisible || isLogoVisible).toBeTruthy();

    // Take a success screenshot (optional)
    await page.screenshot({ path: 'screenshots/login-success.png', fullPage: true });

    console.log('✓ Successfully logged into Gmail');
  });
});
