const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');
const path = require('path');

const chromeOptions = new chrome.Options()
  .addArguments('--headless')
  .addArguments('--disable-gpu')
  .addArguments('--no-sandbox')
  .addArguments('--disable-dev-shm-usage');

function mdToHtml(mdText) {
  let html = mdText;
  
  // Replace code blocks
  html = html.replace(/```javascript([\s\S]*?)```/g, '<pre><code class="lang-js">$1</code></pre>');
  html = html.replace(/```mermaid([\s\S]*?)```/g, '<div class="sequence-diagram-box"><pre class="mermaid-diagram">$1</pre></div>');
  html = html.replace(/```bash([\s\S]*?)```/g, '<pre><code class="lang-bash">$1</code></pre>');
  html = html.replace(/```html([\s\S]*?)```/g, '<pre><code class="lang-html">$1</code></pre>');
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  
  // Headers
  html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
  html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  html = html.replace(/^#### (.*?)$/gm, '<h4>$1</h4>');
  
  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  
  // Lines parsing
  const lines = html.split('\n');
  let inTable = false;
  let inList = false;
  let result = [];
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    
    // List parsing
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        result.push('<ul>');
        inList = true;
      }
      result.push(`<li>${line.substring(2)}</li>`);
      continue;
    } else if (inList && !line.startsWith('- ') && !line.startsWith('* ')) {
      result.push('</ul>');
      inList = false;
    }
    
    // Table parsing
    if (line.startsWith('|')) {
      if (!inTable) {
        result.push('<div class="table-responsive"><table>');
        inTable = true;
        
        // Header row
        const cells = line.split('|').map(c => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1);
        result.push('<thead><tr>' + cells.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>');
        // skip separator line if next
        if (lines[i+1] && (lines[i+1].trim().includes('---') || lines[i+1].trim().startsWith('|--') || lines[i+1].trim().startsWith('|-'))) {
          i++; // skip separator
        }
        continue;
      } else {
        const cells = line.split('|').map(c => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1);
        result.push('<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>');
        continue;
      }
    } else if (inTable && !line.startsWith('|')) {
      result.push('</tbody></table></div>');
      inTable = false;
    }
    
    // Paragraphs or empty lines
    if (line === '') {
      result.push('<br>');
    } else if (line === '---') {
      result.push('<hr>');
    } else if (!line.startsWith('<h') && !line.startsWith('<hr') && !line.startsWith('<pre') && !line.startsWith('<code') && !line.startsWith('</pre') && !line.startsWith('</code') && !line.startsWith('<ul') && !line.startsWith('<li') && !line.startsWith('</ul') && !line.startsWith('<div') && !line.startsWith('</div')) {
      result.push(`<p>${lines[i]}</p>`);
    } else {
      result.push(lines[i]);
    }
  }
  
  if (inList) result.push('</ul>');
  if (inTable) result.push('</tbody></table></div>');
  
  return result.join('\n');
}

(async function generateReportPdf() {
  let driver;
  try {
    const reportMdPath = path.resolve(__dirname, '..', '..', 'Graduation_Project_Report.md');
    console.log(`Reading report markdown from: ${reportMdPath}`);
    const mdContent = fs.readFileSync(reportMdPath, 'utf-8');
    
    const bodyContent = mdToHtml(mdContent);
    
    const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Graduation Project Report - Planet Leaf Analyzer</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 3.5cm 2cm 2cm 2cm;
      @bottom-right {
        content: counter(page);
      }
    }
    
    body {
      font-family: 'Inter', sans-serif;
      color: #000;
      line-height: 1.6;
      font-size: 11pt;
      background: #fff;
    }

    /* Page-Border printed on every page */
    .page-border {
      position: fixed;
      top: 0.8cm;
      bottom: 0.8cm;
      left: 0.8cm;
      right: 0.8cm;
      border: 3px double #000;
      pointer-events: none;
      z-index: 9999;
    }

    /* Header with logos repeated on every page */
    .page-header {
      position: fixed;
      top: 1.1cm;
      left: 1.5cm;
      right: 1.5cm;
      height: 1.6cm;
      text-align: center;
      z-index: 9998;
      border-bottom: 1px solid #ddd;
      padding-bottom: 0.2cm;
    }

    .page-header img {
      height: 100%;
      display: inline-block;
    }
    
    h1, h2, h3, h4 {
      font-family: 'Outfit', sans-serif;
      color: #000;
      page-break-after: avoid;
    }
    
    h1 {
      font-size: 20pt;
      margin-top: 1cm;
      margin-bottom: 0.8cm;
      border-bottom: 2px solid #000;
      padding-bottom: 0.3cm;
    }
    
    h2 {
      font-size: 15pt;
      margin-top: 1cm;
      margin-bottom: 0.6cm;
      border-bottom: 1px solid #ccc;
      padding-bottom: 0.2cm;
    }
    
    h3 {
      font-size: 12pt;
      margin-top: 0.8cm;
      margin-bottom: 0.4cm;
    }
    
    p {
      margin-bottom: 0.5cm;
      text-align: justify;
    }
    
    ul, ol {
      margin-bottom: 0.5cm;
      padding-left: 0.8cm;
    }
    
    li {
      margin-bottom: 0.2cm;
    }
    
    code {
      font-family: Consolas, Monaco, monospace;
      background: #f1f5f9;
      padding: 2px 5px;
      border-radius: 4px;
      font-size: 9.5pt;
    }
    
    pre {
      font-family: Consolas, Monaco, monospace;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.4cm;
      border-radius: 6px;
      overflow-x: auto;
      margin-bottom: 0.5cm;
      font-size: 9pt;
      white-space: pre-wrap;
    }
    
    .sequence-diagram-box {
      background: #fafafa;
      border: 1px solid #cbd5e1;
      padding: 0.4cm;
      margin: 0.6cm 0;
      border-radius: 4px;
      page-break-inside: avoid;
    }
    
    .sequence-diagram-box pre {
      background: none;
      border: none;
      padding: 0;
      margin: 0;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.6cm 0;
      page-break-inside: avoid;
    }
    
    th, td {
      border: 1px solid #94a3b8;
      padding: 8pt 10pt;
      text-align: left;
      font-size: 10pt;
    }
    
    th {
      background: #f1f5f9;
      font-weight: 600;
      color: #000;
    }
    
    tr:nth-child(even) td {
      background: #f8fafc;
    }
    
    hr {
      page-break-after: always;
      border: none;
      height: 0;
      margin: 0;
      padding: 0;
    }
    
    strong {
      color: #000;
    }
    
    /* Cover Page Custom Styling */
    .title-page-container {
      height: 20cm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      box-sizing: border-box;
      page-break-after: always;
      padding-top: 1cm;
    }
    
    .thesis-main-title {
      font-family: 'Outfit', sans-serif;
      font-size: 28pt;
      font-weight: 700;
      color: #000;
      margin-top: 2cm;
      line-height: 1.2;
    }
    
    .thesis-subtitle {
      font-size: 14pt;
      color: #334155;
      margin-top: 0.5cm;
      max-width: 90%;
      margin-left: auto;
      margin-right: auto;
      line-height: 1.5;
    }
    
    .thesis-author-meta {
      margin-top: 2cm;
      font-size: 12pt;
      color: #000;
    }
    
    .thesis-author-meta p {
      text-align: center;
      margin-bottom: 0.3cm;
    }
  </style>
</head>
<body>

  <!-- Fixed double page borders -->
  <div class="page-border"></div>

  <!-- Fixed header containing the extracted university logos -->
  <div class="page-header">
    <img src="logos/logo_1.png" alt="University Logos Header">
  </div>

  <!-- Cover Page -->
  <div class="title-page-container">
    <div style="height: 1.5cm;"></div>
    <div>
      <div class="thesis-main-title">Planet Leaf Analyzer<br>(LeafAI Pro)</div>
      <div class="thesis-subtitle">An AI-Powered Client-Server Web Application for Real-Time Plant Disease Detection using Deep Learning ONNX Models</div>
    </div>
    
    <div class="thesis-author-meta">
      <p>Submitted in partial fulfillment of the requirements for the Degree of Bachelor of Science in Computer Science (Software Engineering)</p>
      <p style="margin-top: 1.5cm;">Author: <strong>Waseem Amir Shafek Azer</strong></p>
      <p>Supervised by Faculty Committee | Academic Year: <strong>2025/2026</strong></p>
    </div>
  </div>
  
  <hr>

  <!-- Main Body Content -->
  <div class="report-content-body">
    ${bodyContent}
  </div>

</body>
</html>`;

    const outHtmlPath = path.resolve(__dirname, 'Graduation_Project_Report.html');
    console.log(`Writing HTML representation to: ${outHtmlPath}`);
    fs.writeFileSync(outHtmlPath, htmlTemplate, 'utf-8');
    
    console.log('Launching Headless Chrome via Selenium...');
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();
      
    const fileUrl = 'file:///' + outHtmlPath.replace(/\\/g, '/');
    console.log(`Loading URL in browser: ${fileUrl}`);
    await driver.get(fileUrl);
    
    await driver.wait(async () => {
      const state = await driver.executeScript('return document.readyState');
      return state === 'complete';
    }, 15000);
    
    console.log('Printing PDF...');
    const pdfBase64 = await driver.printPage({
      background: true,
      orientation: 'portrait'
    });
    
    const pdfBuffer = Buffer.from(pdfBase64, 'base64');
    const outPdfPath = path.resolve(__dirname, '..', '..', 'Graduation_Project_Report.pdf');
    fs.writeFileSync(outPdfPath, pdfBuffer);
    console.log(`✅ PDF successfully created at: ${outPdfPath}`);
  } catch (err) {
    console.error('❌ Error generating report PDF:', err);
  } finally {
    if (driver) await driver.quit();
  }
})();
