const { By, until } = require('selenium-webdriver');
const assert = require('assert');
const path = require('path');
const fs = require('fs');

async function testAnalysis(driver, baseUrl, sampleImagePath, screenshotDir) {
  console.log('\n--- Running Selenium Analysis & Image Upload Tests ---');

  // Step 1: Navigate to Upload Page
  console.log('Navigating to Leaf Upload/Analysis Page...');
  await driver.get(baseUrl);
  
  // Click Start Diagnosis button
  const startDiagBtn = await driver.wait(
    until.elementLocated(By.xpath("//button[contains(text(), 'Start Diagnosis')]")),
    5000
  );
  await startDiagBtn.click();

  // Wait for upload container
  await driver.wait(until.elementLocated(By.className('upload-container')), 5000);
  console.log('Successfully navigated to upload page.');

  // Step 2: Select Plant Type (e.g. Guava or Tomato)
  console.log('Selecting plant type: Guava');
  // In LeafUpload: <input type="radio" name="plantType" value="guava">
  // The radio inputs are hidden but we can click them or their surrounding card label.
  const guavaRadio = await driver.findElement(By.css('input[name="plantType"][value="guava"]'));
  // Click using javascript since the radio itself might be visually hidden
  await driver.executeScript("arguments[0].click();", guavaRadio);

  // Take screenshot of selection
  const selectPlantScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '4_select_plant.png'),
    selectPlantScreenshot,
    'base64'
  );
  console.log('📸 Captured 4_select_plant.png');

  // Step 3: Send image file path to #fileInput
  console.log(`Uploading test image from: ${sampleImagePath}`);
  const fileInput = await driver.findElement(By.id('fileInput'));
  await fileInput.sendKeys(sampleImagePath);

  // Wait for preview area to become visible
  console.log('Waiting for image preview area to show...');
  const previewArea = await driver.findElement(By.id('previewArea'));
  await driver.wait(async () => {
    const isDisplayed = await previewArea.isDisplayed();
    const classAttr = await previewArea.getAttribute('class');
    return isDisplayed && !classAttr.includes('hidden');
  }, 5000);

  // Take screenshot of preview
  const previewScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '5_image_preview.png'),
    previewScreenshot,
    'base64'
  );
  console.log('📸 Captured 5_image_preview.png');

  // Step 4: Click Start Analysis
  console.log('Clicking Start Analysis...');
  const analyzeBtn = await driver.findElement(By.css('#previewArea button.primary'));
  await analyzeBtn.click();

  // Step 5: Wait for results to display
  console.log('Waiting for analysis results to display...');
  const resultsSec = await driver.findElement(By.id('resultsSec'));
  await driver.wait(async () => {
    const isDisplayed = await resultsSec.isDisplayed();
    const classAttr = await resultsSec.getAttribute('class');
    return isDisplayed && !classAttr.includes('hidden');
  }, 10000);

  // Extract result text
  const highestResultText = await driver.findElement(By.id('highestResult')).getText();
  console.log(`✅ Results displayed! Top inference result: "${highestResultText}"`);

  // Assert results are not empty
  assert.ok(highestResultText.length > 0, 'Highest result text should not be empty');

  // Take final results screenshot
  const resultsScreenshot = await driver.takeScreenshot();
  fs.writeFileSync(
    path.join(screenshotDir, '6_analysis_results.png'),
    resultsScreenshot,
    'base64'
  );
  console.log('📸 Captured 6_analysis_results.png - Core analysis workflow validated!');
}

module.exports = { testAnalysis };
