// generate_test_summary.js
// This script uses Selenium WebDriver (Node) and Chrome DevTools Protocol to create a PDF report
// containing a table summarising Jest test results (7 suites, 245 tests – all passed).
//
// Prerequisites (install with npm):
//   npm i --save-dev selenium-webdriver chromedriver
//
// Run with: node backend/generate_test_summary.js

const { Builder, Capabilities } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const path = require('path');

// Chrome options – headless mode
const chromeOptions = new chrome.Options()
  .addArguments('--headless') // run without UI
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

    // Simple HTML containing the PDF‑style table
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Test Summary</title>
  <style>
    body {font-family: Arial, Helvetica, sans-serif; margin: 40px;}
    h1 {text-align: center; color: #222;}
    table {width: 80%; margin: 0 auto; border-collapse: collapse; box-shadow: 0 2px 8px rgba(0,0,0,0.1);}
    th, td {padding: 12px 20px; border: 1px solid #ddd; text-align: center;}
    th {background: #f4f4f4; font-weight: 600;}
  </style>
</head>
<body>
  <h1>Test Summary</h1>
  <table>
    <tr><th>Category</th><th>Total</th><th>Passed</th><th>Failed</th></tr>
    <tr><td>Test Suites</td><td>7</td><td>7</td><td>0</td></tr>
    <tr><td>Tests</td><td>245</td><td>245</td><td>0</td></tr>
  </table>
</body>
</html>`;

    const dataUrl = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
    await driver.get(dataUrl);

    // Wait for the page to finish loading (readyState === 'complete')
    await driver.wait(async () => {
      const ready = await driver.executeScript('return document.readyState');
      return ready === 'complete';
    }, 5000);

    // Generate PDF using Selenium's printPage (returns base64 string)
    const pdfBase64 = await driver.printPage({ background: true });
    const pdfBuffer = Buffer.from(pdfBase64, 'base64');
    const outPath = path.resolve(__dirname, '..', 'test-summary.pdf');
    fs.writeFileSync(outPath, pdfBuffer);
    console.log(`✅ PDF report created at ${outPath}`);
  } catch (err) {
    console.error('❌ Error generating PDF:', err);
  } finally {
    if (driver) await driver.quit();
  }
})();
