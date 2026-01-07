const { test } = require('@playwright/test');
const { processPracticeForm } = require('../models/PracticeForm.js');

test('Submit Practice Form using Excel data', async ({ page }) => {
  
  await processPracticeForm(page, 'Sheet1');
});
