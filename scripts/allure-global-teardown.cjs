const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

async function globalTeardown() {
  const resultsDir = path.resolve('allure-results');
  const reportsRoot = path.resolve('allure-report');

  // Generate a unique folder name for every execution
  const now = new Date();

  const timestamp = [
    String(now.getDate()).padStart(2, '0'),
    String(now.getMonth() + 1).padStart(2, '0'),
    now.getFullYear(),
    String(now.getHours()),
    String(now.getMinutes()).padStart(2, '0'),
    String(now.getSeconds()).padStart(2, '0'),
  ].join('_');

  const reportDir = path.join(
    reportsRoot,
    `result_${timestamp}`
  );

  // Create the report folder
  fs.mkdirSync(reportDir, { recursive: true });

  console.log(`Generating Allure report: ${reportDir}`);

  // Generate report from the existing results folder
  execSync(
    `npx allure generate "${resultsDir}" --single-file -o "${reportDir}" --clean`,
    { stdio: 'inherit' }
  );

  console.log('Allure report generated successfully!');
}

module.exports = globalTeardown;