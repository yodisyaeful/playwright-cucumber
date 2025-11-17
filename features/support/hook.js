const { AfterStep, After, AfterAll } = require('@cucumber/cucumber');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');

let pageInstance;
let browserInstance;
const testResults = [];

function setPageAndBrowser(page, browser) {
    pageInstance = page;
    browserInstance = browser;
}

AfterStep(async function ({ result, pickle, pickleStep }) {
    if (result.status === 'FAILED' && pageInstance) {
        const screenshotsDir = path.join(process.cwd(), 'screenshots');
        if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir);

        const feature = pickle.uri ? path.basename(pickle.uri, '.feature') : 'feature';
        const scenario = pickle.name.replace(/\s+/g, '_');
        const step = pickleStep.text.replace(/\s+/g, '_');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const fileName = `${feature}_${scenario}_${step}_${timestamp}.png`;
        const filePath = path.join(screenshotsDir, fileName);

        await pageInstance.screenshot({ path: filePath, fullPage: true });
        console.log(`Screenshot saved to ${filePath}`);
    }
});

After(async function ({ result, pickle }) {
    testResults.push({
        feature: pickle.uri ? path.basename(pickle.uri) : 'Unknown Feature',
        scenario: pickle.name,
        status: result.status,
        error: result.exception?.message || '',
    });

    if (browserInstance) {
        await browserInstance.close();
        pageInstance = null;
        browserInstance = null;
    }
});

AfterAll(async function () {
    if (testResults.length === 0) return;

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Test Report');

    worksheet.columns = [
        { header: 'Feature', key: 'feature', width: 30 },
        { header: 'Scenario', key: 'scenario', width: 40 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Error Message', key: 'error', width: 60 },
    ];

    testResults.forEach(row => worksheet.addRow(row));

    const reportsDir = path.join(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir);

    const filename = `TestReport_${new Date().toISOString().replace(/[:.]/g, '-')}.xlsx`;
    const reportPath = path.join(reportsDir, filename);

    await workbook.xlsx.writeFile(reportPath);
    console.log(`Test report saved to ${reportPath}`);
});

module.exports = {
    setPageAndBrowser,
};