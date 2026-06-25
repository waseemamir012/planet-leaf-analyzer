const { By, until } = require('selenium-webdriver');
const assert = require('assert');
const path = require('path');
const fs = require('fs');

async function testLogin(driver, baseUrl, testUser, screenshotDir) {
  console.log('\n--- Running Selenium Login Page Tests ---');

  // Step 1: Navigate to Home and then Login
  console.log(`Navigating to: ${baseUrl}`);
  await driver.get(baseUrl);

  // Click Login in nav
  console.log('Navigating to Login view...');
  const loginNavBtn = await driver.wait(
    until.elementLocated(By.xpath("//button[contains(text(), 'Login')]")),
    5000
  );
  await loginNavBtn.click();

  // Capture screenshot of Login screen
  await driver.sleep(1000);
  const loginFormScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '1_login_view.png'),
    loginFormScreenshot,
    'base64'
  );
  console.log('📸 Captured 1_login_view.png');

  // --- Scenario 2.1: Invalid Credentials ---
  console.log('Executing Scenario: Invalid Credentials');
  
  const emailInput = await driver.findElement(By.id('loginEmail'));
  const passwordInput = await driver.findElement(By.id('loginPassword'));
  const submitBtn = await driver.findElement(By.css('#loginForm button[type="submit"]'));

  // Enter bad info
  await emailInput.sendKeys('bad_user_selenium@example.com');
  await passwordInput.sendKeys('WrongPassword123');
  await submitBtn.click();

  // Handle Javascript Alert Popup
  try {
    await driver.wait(until.alertIsPresent(), 5000);
    const alert = await driver.switchTo().alert();
    const alertText = await alert.getText();
    console.log(`✅ Alert caught successfully with message: "${alertText}"`);
    assert.match(alertText, /Invalid credentials/i);
    await alert.accept();
  } catch (err) {
    console.error('❌ Expected failure alert did not appear!', err);
    throw err;
  }

  // Clear inputs for next test
  await emailInput.clear();
  await passwordInput.clear();

  // --- Scenario 2.2: Valid Credentials ---
  console.log('Executing Scenario: Valid Credentials');
  await emailInput.sendKeys(testUser.email);
  await passwordInput.sendKeys(testUser.password);

  // Take screenshot before submit
  const filledLoginScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '2_filled_login.png'),
    filledLoginScreenshot,
    'base64'
  );
  console.log('📸 Captured 2_filled_login.png');

  await submitBtn.click();

  // Wait for login success (navigation updates)
  console.log('Waiting for authentication token and user redirect...');
  await driver.wait(async () => {
    // Assert navigation bar displays logout or greeting
    const navText = await driver.findElement(By.id('mainNav')).getText();
    return navText.includes('Logout') || navText.toLowerCase().includes('hi');
  }, 7000);

  // Save screenshot of logged in state
  const loggedInScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '3_login_success.png'),
    loggedInScreenshot,
    'base64'
  );
  console.log('📸 Captured 3_login_success.png - Successfully Logged In!');
}

module.exports = { testLogin };
