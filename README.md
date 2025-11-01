# Gmail Login Automation

Automated testing for Gmail login functionality using Playwright and TypeScript.

## Features

- Automated Gmail login process
- Comprehensive login assertions
- Screenshot capture on success/failure
- TypeScript support
- Environment-based configuration
- Multiple test execution modes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Gmail account for testing

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Gmail-login-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Create a `.env` file from the example:
```bash
cp .env.example .env
```

5. Edit the `.env` file and add your Gmail credentials:
```
GMAIL_EMAIL=your.email@gmail.com
GMAIL_PASSWORD=your_password_here
HEADLESS=false
```

**Important Security Notes:**
- Never commit your `.env` file to version control
- Use an app-specific password if you have 2FA enabled
- Consider using a test account rather than your primary Gmail account

## Usage

### Run Tests

Run tests in headless mode:
```bash
npm test
```

Run tests with visible browser:
```bash
npm run test:headed
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests with UI mode:
```bash
npm run test:ui
```

View test report:
```bash
npm run report
```

## Test Structure

The test performs the following steps:

1. Navigates to Gmail (mail.google.com)
2. Enters the email address
3. Clicks "Next"
4. Enters the password
5. Clicks "Next" to submit
6. Waits for Gmail interface to load
7. Asserts successful login by checking for:
   - Compose button
   - Gmail logo
   - Inbox label
   - Correct URL (mail.google.com)
8. Takes screenshots for verification

## Configuration

### Playwright Configuration

The `playwright.config.ts` file contains:
- Test timeout settings
- Browser configuration
- Screenshot and video settings
- Headless mode configuration

### Environment Variables

- `GMAIL_EMAIL`: Your Gmail email address
- `GMAIL_PASSWORD`: Your Gmail password
- `HEADLESS`: Set to "true" for headless mode, "false" to see the browser

## Troubleshooting

### 2-Factor Authentication (2FA)

If your account has 2FA enabled, you'll need to:
1. Generate an app-specific password in your Google Account settings
2. Use that app-specific password in the `.env` file

### Login Fails

If the test fails:
1. Check the screenshots in the `screenshots/` directory
2. Review the error messages in the test output
3. Ensure your credentials are correct in the `.env` file
4. Try running in headed mode to see what's happening

### CAPTCHA or Security Checks

Google may show CAPTCHA or security checks for automated logins. To mitigate:
- Use a test account that you regularly log in to from your IP
- Run tests less frequently
- Consider using cookies to maintain session state

## Project Structure

```
Gmail-login-automation/
├── tests/
│   └── gmail-login.spec.ts    # Main test file
├── screenshots/               # Generated screenshots
├── .env.example              # Environment template
├── .gitignore               # Git ignore rules
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Project dependencies
└── README.md              # This file
```

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!
