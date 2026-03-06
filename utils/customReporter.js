const fs = require('fs');
const path = require('path');

/**
 * Custom Playwright Reporter
 * Generates a detailed console summary + custom JSON & HTML reports
 * Works alongside Allure reporter configured in playwright.config.js
 * 
 * Captures:
 * - Test suite and test case details
 * - Pass/Fail/Skip status with duration
 * - Error messages for failures
 * - Overall summary with pass rate
 * - Timestamp and environment info
 */
class CustomReporter {
  constructor(options = {}) {
    this.outputDir = options.outputDir || 'custom-report';
    this.results = [];
    this.suites = {};
    this.startTime = null;
    this.endTime = null;
  }

  /**
   * Called once before running tests
   */
  onBegin(config, suite) {
    this.startTime = new Date();
    console.log('\n========================================');
    console.log('  TEST EXECUTION STARTED');
    console.log(`  Date: ${this.startTime.toLocaleString()}`);
    console.log(`  Environment: ${process.env.ENV || 'dev'}`);
    console.log(`  Retries: ${config.projects[0]?.retries || 0}`);
    console.log(`  Workers: ${config.workers}`);
    console.log(`  Total Tests: ${suite.allTests().length}`);
    console.log('========================================\n');
  }

  /**
   * Called when a test begins
   */
  onTestBegin(test) {
    console.log(`  >> RUNNING: ${test.title}`);
  }

  /**
   * Called when a test ends
   */
  onTestEnd(test, result) {
    const statusLabel = {
      passed: 'PASSED',
      failed: 'FAILED',
      skipped: 'SKIPPED',
      timedOut: 'TIMED OUT',
      interrupted: 'INTERRUPTED',
    };

    const label = statusLabel[result.status] || 'UNKNOWN';
    const duration = (result.duration / 1000).toFixed(2);

    console.log(`  [${label}] ${test.title} (${duration}s)`);

    if (result.status === 'failed' && result.errors.length > 0) {
      console.log(`     Error: ${result.errors[0].message?.split('\n')[0]}`);
    }

    const suiteName = test.parent?.title || 'Ungrouped';

    if (!this.suites[suiteName]) {
      this.suites[suiteName] = [];
    }

    const testResult = {
      title: test.title,
      suite: suiteName,
      status: result.status,
      duration: result.duration,
      retry: result.retry,
      errors: result.errors.map(e => ({
        message: e.message?.split('\n')[0] || 'Unknown error',
        stack: e.stack || '',
      })),
    };

    this.suites[suiteName].push(testResult);
    this.results.push(testResult);
  }

  /**
   * Called once after all tests have run
   */
  async onEnd(result) {
    this.endTime = new Date();
    const totalDuration = ((this.endTime - this.startTime) / 1000).toFixed(2);

    const passed = this.results.filter(r => r.status === 'passed').length;
    const failed = this.results.filter(r => r.status === 'failed').length;
    const skipped = this.results.filter(r => r.status === 'skipped').length;
    const timedOut = this.results.filter(r => r.status === 'timedOut').length;
    const total = this.results.length;
    const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;

    // Console Summary
    console.log('\n========================================');
    console.log('  TEST EXECUTION SUMMARY');
    console.log('========================================');
    console.log(`  Passed:    ${passed}`);
    console.log(`  Failed:    ${failed}`);
    console.log(`  Skipped:   ${skipped}`);
    console.log(`  Timed Out: ${timedOut}`);
    console.log('----------------------------------------');
    console.log(`  Total:     ${total}`);
    console.log(`  Pass Rate: ${passRate}%`);
    console.log(`  Duration:  ${totalDuration}s`);
    console.log(`  Status:    ${result.status.toUpperCase()}`);
    console.log('========================================');

    // Generate report files
    await this._generateJSONReport(passed, failed, skipped, timedOut, total, passRate, totalDuration);
    await this._generateHTMLReport(passed, failed, skipped, timedOut, total, passRate, totalDuration);

    console.log('\n  Reports generated:');
    console.log(`  - Custom:  ${path.resolve(this.outputDir)}`);
    console.log(`  - Allure:  Run "npx allure generate allure-results -o allure-report --clean" to generate`);
    console.log(`             Run "npx allure open allure-report" to view\n`);
  }

  /**
   * Generate JSON report file
   */
  async _generateJSONReport(passed, failed, skipped, timedOut, total, passRate, totalDuration) {
    const reportDir = path.resolve(this.outputDir);
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const report = {
      metadata: {
        environment: process.env.ENV || 'dev',
        startTime: this.startTime.toISOString(),
        endTime: this.endTime.toISOString(),
        duration: `${totalDuration}s`,
      },
      summary: { total, passed, failed, skipped, timedOut, passRate: `${passRate}%` },
      suites: this.suites,
    };

    fs.writeFileSync(path.join(reportDir, 'report.json'), JSON.stringify(report, null, 2));
  }

  /**
   * Generate HTML report file
   */
  async _generateHTMLReport(passed, failed, skipped, timedOut, total, passRate, totalDuration) {
    const reportDir = path.resolve(this.outputDir);
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const suiteRows = Object.entries(this.suites)
      .map(([suiteName, tests]) => {
        const testRows = tests
          .map(t => {
            const statusClass = t.status === 'passed' ? 'pass' : t.status === 'failed' ? 'fail' : 'skip';
            const errorMsg = t.errors.length > 0 ? `<div class="error">${t.errors[0].message}</div>` : '';
            return `
              <tr class="${statusClass}">
                <td>${t.title}</td>
                <td class="status">${t.status.toUpperCase()}</td>
                <td>${(t.duration / 1000).toFixed(2)}s</td>
                <td>${t.retry}</td>
                <td>${errorMsg}</td>
              </tr>`;
          })
          .join('');

        return `
          <h3>${suiteName}</h3>
          <table>
            <thead><tr><th>Test</th><th>Status</th><th>Duration</th><th>Retry</th><th>Error</th></tr></thead>
            <tbody>${testRows}</tbody>
          </table>`;
      })
      .join('');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Playwright Custom Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f5f5f5; padding: 20px; }
    .header { background: #1a1a2e; color: white; padding: 30px; border-radius: 10px; margin-bottom: 20px; }
    .header h1 { font-size: 24px; margin-bottom: 5px; }
    .header p { color: #aaa; font-size: 14px; }
    .summary { display: flex; gap: 15px; margin-bottom: 20px; flex-wrap: wrap; }
    .card { background: white; border-radius: 10px; padding: 20px; flex: 1; min-width: 150px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); text-align: center; }
    .card h2 { font-size: 32px; margin-bottom: 5px; }
    .card p { color: #666; font-size: 14px; }
    .card.total h2 { color: #1a1a2e; }
    .card.passed h2 { color: #27ae60; }
    .card.failed h2 { color: #e74c3c; }
    .card.skipped h2 { color: #f39c12; }
    .card.rate h2 { color: #3498db; }
    .card.duration h2 { color: #9b59b6; font-size: 24px; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 20px; }
    th { background: #1a1a2e; color: white; padding: 12px 15px; text-align: left; }
    td { padding: 12px 15px; border-bottom: 1px solid #eee; font-size: 14px; }
    tr.pass td.status { color: #27ae60; font-weight: bold; }
    tr.fail td.status { color: #e74c3c; font-weight: bold; }
    tr.skip td.status { color: #f39c12; font-weight: bold; }
    tr.fail { background: #fff5f5; }
    .error { color: #e74c3c; font-size: 12px; }
    h3 { margin: 20px 0 10px; color: #1a1a2e; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Playwright Custom Report</h1>
    <p>Environment: ${process.env.ENV || 'dev'} | ${this.startTime.toLocaleString()} | Duration: ${totalDuration}s</p>
  </div>
  <div class="summary">
    <div class="card total"><h2>${total}</h2><p>Total</p></div>
    <div class="card passed"><h2>${passed}</h2><p>Passed</p></div>
    <div class="card failed"><h2>${failed}</h2><p>Failed</p></div>
    <div class="card skipped"><h2>${skipped + timedOut}</h2><p>Skipped</p></div>
    <div class="card rate"><h2>${passRate}%</h2><p>Pass Rate</p></div>
    <div class="card duration"><h2>${totalDuration}s</h2><p>Duration</p></div>
  </div>
  ${suiteRows}
</body>
</html>`;

    fs.writeFileSync(path.join(reportDir, 'report.html'), html);
  }
}

module.exports = CustomReporter;
