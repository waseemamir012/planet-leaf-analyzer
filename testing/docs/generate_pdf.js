const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const path = require('path');

const chromeOptions = new chrome.Options()
  .addArguments('--headless')
  .addArguments('--disable-gpu')
  .addArguments('--no-sandbox')
  .addArguments('--disable-dev-shm-usage');

(async function generatePdf() {
  let driver;
  try {
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();

    const filePath = 'file:///' + path.resolve(__dirname, 'PlanetLeafAnalyzer_245_TestCases.html').replace(/\\/g, '/');
    console.log(`Loading ${filePath}...`);
    await driver.get(filePath);

    // Wait for page to be completely ready
    await driver.wait(async () => {
      const ready = await driver.executeScript('return document.readyState');
      return ready === 'complete';
    }, 15000);

    console.log('Printing static page to PDF in landscape mode...');
    const pdfBase64 = await driver.printPage({
      background: true,
      orientation: 'landscape'
    });
    const pdfBuffer = Buffer.from(pdfBase64, 'base64');
    const outPath = path.resolve(__dirname, 'PlanetLeafAnalyzer_245_TestCases.pdf');
    fs.writeFileSync(outPath, pdfBuffer);
    console.log(`✅ PDF created successfully at: ${outPath}`);
  } catch (err) {
    console.error('❌ Error generating PDF:', err);
  } finally {
    if (driver) await driver.quit();
  }
})();
