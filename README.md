# 🤖 Sentinel Tech - Playwright Automation Testing

[![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://javascript.info/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

> Take home test project - January 2026

Automated testing framework built with Playwright and JavaScript for end-to-end testing of web applications. This project demonstrates automation best practices including custom helper functions, reporting, and CI/CD integration.

---

## 📋 Table of Contents

- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Project Structure](#-project-structure)
- [Configuration](#%EF%B8%8F-configuration)
- [Running Tests](#-running-tests)
- [Custom Helpers](#-custom-helpers)
- [Test Reports](#-test-reports)
- [Environment Variables](#-environment-variables)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## ✨ Features

- 🎯 **End-to-End Testing** with Playwright
- 🔧 **Custom Helper Functions** for common test operations
- 📊 **HTML & JSON Reports** with screenshots on failure
- 🌐 **Multi-Browser Support** (Chromium, Firefox, WebKit)
- 🔄 **CI/CD Integration** with GitHub Actions
- ⚙️ **Flexible Configuration** with custom viewport and zoom settings
- 📝 **Page Object Model** for maintainable test code
- 🎨 **Custom Browser Settings** (70% zoom, maximized window)

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

Check your installations:

```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
git --version   # Should show 2.x.x or higher
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/haekal80/sentinel-tech.git
cd sentinel-tech
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Playwright Test framework
- All required browsers (Chromium, Firefox, WebKit)
- Additional dependencies

### 3. Install Playwright Browsers (if not auto-installed)

```bash
npx playwright install
```

Or install specific browsers:

```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

---

## 📁 Project Structure

```
sentinel-tech/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD configuration
├── report-db/                      # Test report database
├── tests/
│   ├── specs/                      # Test specification files
│   │   └── demoqa.spec.js         # Example test suite
│   ├── pages/                      # Page Object Models
│   └── helpers/                    # Custom helper functions
│       └── waitHelpers.js         # Custom wait utilities
├── .env                            # Environment variables (DO NOT COMMIT)
├── .gitignore                      # Git ignore rules
├── package.json                    # Project dependencies
├── playwright.config.js            # Playwright configuration
└── README.md                       # Project documentation
```

---

## ⚙️ Configuration

The project uses a custom Playwright configuration with the following settings:

### Browser Settings

- **Viewport**: `null` (uses full window size)
- **Zoom Level**: 70% (0.7 scale factor)
- **Window State**: Maximized
- **Headless Mode**: Disabled (you can see the browser)

### Timeouts

- **Test Timeout**: 30 seconds
- **Action Timeout**: 10 seconds
- **Navigation Timeout**: 30 seconds

### Modify Configuration

Edit `playwright.config.js` to customize settings:

```javascript
module.exports = {
  use: {
    headless: false,              // Set to true for headless mode
    viewport: null,               // Keep null for fullscreen
    launchOptions: {
      args: ['--start-maximized']
    }
  }
};
```

---

## 🏃 Running Tests

### Run All Tests

```bash
npm test
```

Or using Playwright directly:

```bash
npx playwright test
```

### Run Specific Test File

```bash
npx playwright test tests/specs/demoqa.spec.js
```

### Run in Headed Mode (See Browser)

```bash
npx playwright test --headed
```

### Run in Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run with UI Mode (Interactive)

```bash
npx playwright test --ui
```

### Debug Mode

```bash
npx playwright test --debug
```

### Run Specific Test by Name

```bash
npx playwright test -g "test name"
```

---

## 🛠️ Custom Helpers

### waitUntilLocatorNotExist

Custom helper function to wait until an element is removed from the DOM.

**Location**: `tests/helpers/waitHelpers.js`

**Usage**:

```javascript
const { waitUntilLocatorNotExist } = require('../helpers/waitHelpers');

// Wait for loading spinner to disappear
await waitUntilLocatorNotExist(page, '#loading-spinner', {
  timeout: 10000,   // Maximum wait time (10 seconds)
  interval: 500     // Check every 500ms
});
```

**Parameters**:
- `page`: Playwright page object
- `locator`: CSS selector string
- `options`: 
  - `timeout`: Maximum wait time in milliseconds (default: 30000)
  - `interval`: Polling interval in milliseconds (default: 500)

---

## 📊 Test Reports

### View Last Test Report

```bash
npx playwright show-report
```

### Generate HTML Report

Reports are automatically generated after test runs in the `playwright-report/` directory.

### Open Report in Browser

```bash
npm run report
```

Or manually:

```bash
npx playwright show-report
```

### Report Features

- ✅ Test execution summary
- 📸 Screenshots on failure
- 🎥 Video recordings (if enabled)
- 📋 Detailed error logs
- ⏱️ Execution time breakdown

---

## 🔐 Environment Variables

Create a `.env` file in the root directory for sensitive data:

```env
# Base URL
BASE_URL=https://demoqa.com

# Credentials (if needed)
TEST_USERNAME=your_username
TEST_PASSWORD=your_password

# API Keys (if needed)
API_KEY=your_api_key
```

**⚠️ Important**: Never commit `.env` file to Git. It's already in `.gitignore`.

### Using Environment Variables

```javascript
require('dotenv').config();

const baseURL = process.env.BASE_URL;
const username = process.env.TEST_USERNAME;
```

---

## 🐛 Troubleshooting

### Issue: Browsers not installed

**Solution**:
```bash
npx playwright install
```

### Issue: Tests timeout

**Solution**: Increase timeout in `playwright.config.js`:
```javascript
timeout: 60000, // 60 seconds
```

### Issue: Element not found

**Solution**: Use custom wait helper:
```javascript
await page.waitForSelector('#element', { state: 'visible' });
```

### Issue: Zoom not working

**Solution**: Use CSS zoom after page load:
```javascript
await page.evaluate(() => {
  document.body.style.zoom = '0.7';
});
```

### Issue: GitHub Actions failing

**Solution**: Check workflow file and ensure secrets are set:
- Go to Repository Settings → Secrets and variables → Actions
- Add required secrets

---

## 📚 Useful Commands

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run tests in headed mode
npx playwright test --headed

# Run tests in debug mode
npx playwright test --debug

# Run tests with UI
npx playwright test --ui

# Generate code
npx playwright codegen

# Show report
npx playwright show-report

# Update Playwright
npm install -D @playwright/test@latest
npx playwright install

# List all tests
npx playwright test --list

# Run tests in parallel
npx playwright test --workers=4
```

---

## 🎯 Best Practices

1. **Use Page Object Model** for better maintainability
2. **Implement custom wait helpers** instead of hard waits
3. **Use descriptive test names** for better reporting
4. **Add screenshots on failure** for debugging
5. **Keep selectors stable** using data-testid attributes
6. **Use environment variables** for configuration
7. **Run tests in CI/CD** for continuous testing
8. **Keep dependencies updated** for security

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is created for educational purposes as part of a take-home test.

---

## 📞 Contact

**Developer**: Haekal Pangestu

**GitHub**: [@haekal80](https://github.com/haekal80)

**Project Link**: [https://github.com/haekal80/sentinel-tech](https://github.com/haekal80/sentinel-tech)

---

## 🙏 Acknowledgments

- [Playwright Documentation](https://playwright.dev/)
- [DemoQA](https://demoqa.com/) - Test automation practice site
- [Playwright Community](https://github.com/microsoft/playwright)

---

<div align="center">

**⭐ If you find this project helpful, please give it a star! ⭐**

Made with ❤️ by Haekal Pangestu

</div>