const practiceFormPage = require('../pages/PracticeFormPage.js');
const path = require('path');
const XLSX = require('xlsx');

// base test data path
const testDataPath = path.join(
  process.cwd(),
  'tests',
  'testdata',
  'DemoQA'
);

function getTestData(sheetName) {
  const fileName = path.basename(__filename, '.js');
  const excelPath = path.join(testDataPath, `${fileName}.xlsx`);

  const workbook = XLSX.readFile(excelPath);
  const worksheet = workbook.Sheets[sheetName];

  if (!worksheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${excelPath}`);
  }

  return XLSX.utils.sheet_to_json(worksheet);
}

async function processPracticeForm(page, sheetName) {
  const dataRows = getTestData(sheetName);

  await practiceFormPage.openPracticeForm(page);

  for (const row of dataRows) {
    const data = {
      firstName: row.FirstName,
      lastName: row.LastName,
      gender: row.Gender,
      mobile: row.Mobile
    };

    await practiceFormPage.fillPracticeForm(page, data);
    await practiceFormPage.submitForm(page, data);
  }
}

module.exports = {
  processPracticeForm
};
