// run_selenium.js
// Main entry point to run Selenium UI tests.
// Run this file using: node testing/selenium/run_selenium.js

const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const path = require('path');
const { testLogin } = require('./test_login');
const { testAnalysis } = require('./test_analysis');

const baseUrl = 'http://localhost:5000';
const screenshotDir = path.join(__dirname, 'screenshots');
const sampleImagePath = path.join(__dirname, 'sample_leaf.png');

// Ensure screenshots directory exists
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

// Generate a random test user to register programmatically
const timestamp = Date.now();
const testUser = {
  username: `sel_runner_${timestamp}`,
  email: `selenium_test_${timestamp}@example.com`,
  password: `TestPassword123!`
};

// Set up Chrome options (visible browser - no headless)
const chromeOptions = new chrome.Options()
  .addArguments('--no-sandbox')
  .addArguments('--disable-dev-shm-usage')
  .addArguments('--start-maximized');

async function main() {
  console.log('====================================================');
  console.log('🚀 STARTING AUTOMATED SELENIUM WEBDRIVER TEST SUITE');
  console.log('====================================================');

  // Step 1: Programmatically register the test user via REST API
  // This guarantees the login credentials exist and will succeed.
  console.log(`Pre-registering test user: ${testUser.email}...`);
  try {
    const response = await fetch(`${baseUrl}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    
    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error || 'Server registration failed');
    }
    console.log('✅ Test user registered successfully via API.');
  } catch (err) {
    console.error('❌ Failed to pre-register user. Is the server running on http://localhost:5000?', err.message);
    process.exit(1);
  }

  // Step 2: Initialize Webdriver
  let driver;
  try {
    console.log('Launching Headless Chrome Driver...');
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();

    console.log('Chrome Browser initialized successfully.');

    // Step 3: Run Login tests
    await testLogin(driver, baseUrl, testUser, screenshotDir);

    // Step 4: Run Leaf Upload & Analysis tests
    await testAnalysis(driver, baseUrl, sampleImagePath, screenshotDir);

    console.log('\n====================================================');
    console.log('🏆 ALL SELENIUM AUTOMATION TESTS PASSED SUCCESSFULLY!');
    console.log(`📸 Check screenshots in: ${screenshotDir}`);
    console.log('====================================================');
  } catch (err) {
    console.error('\n❌ TEST RUN ENCOUNTERED A FAILURE:');
    console.error(err);
    process.exit(1);
  } finally {
    if (driver) {
      console.log('Closing browser session...');
      await driver.quit();
    }
  }
}

main();
