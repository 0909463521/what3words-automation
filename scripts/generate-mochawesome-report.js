const fs = require('fs');
const path = require('path');

(async () => {
  try {
    const reportDir = path.resolve(__dirname, '..', 'mochawesome-report');
    const logFile = path.join(reportDir, 'wdio-0-0-mochawesome-reporter.log');

    if (!fs.existsSync(logFile)) {
      console.error('No mochawesome log file found at', logFile);
      process.exit(1);
    }

    const raw = fs.readFileSync(logFile, 'utf8');

    let json;
    try {
      json = JSON.parse(raw);
    } catch (err) {
      console.error('Failed to parse JSON from log file:', err.message);
      process.exit(1);
    }

    // Use the mochawesome-report-generator to create HTML
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const marge = require('mochawesome-report-generator');

    await marge.create(json, {
      reportDir,
      reportFilename: 'report',
      overwrite: true,
      inline: true,
      json: false,
    });

    console.log(`HTML report created: ${path.join(reportDir, 'report.html')}`);
  } catch (err) {
    console.error('Error generating report:', err);
    process.exit(1);
  }
})();
