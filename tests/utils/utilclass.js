const XLSX = require('xlsx');

/**
 * Fill input field safely with wait and delay
 * @param {import('@playwright/test').Page} page
 * @param {string} selector
 * @param {string} value
 * @param {number} timeout
 */
export async function inputField(page, selector, value, timeout) {
// wait until element exists & visible
await page.locator(selector).scrollIntoViewIfNeeded();
  await page.waitForSelector(selector, {
    state: 'visible',
    timeout
  });
  await page.fill(selector, value);
}

/**
 * Wait until element exists in DOM (optionally visible)
 * @param {import('@playwright/test').Page} page
 * @param {string} selector - css / xpath selector
 * @param {number} timeout - timeout in ms
 * @param {boolean} visible - wait until visible or just attached
 */
export async function waitUntilExist(
  page,
  selector,
  timeout,
  visible
) {
  const state = visible ? 'visible' : 'attached';

  await page.waitForSelector(selector, {
    state,
    timeout
  });
}

export async function waitUntilLocatorNotExist(page, locator, options = {}) {
  const { timeout = 30000, interval = 500 } = options;
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    const count = await page.locator(locator).count();
    
    if (count === 0) {
      console.log(`Element ${locator} has been removed from the DOM.`);
      return true;
    }
    
    await page.waitForTimeout(interval);
  }

  throw new Error(`Element ${locator} still exists after ${timeout}ms`);
}

/**
 * Read excel file and return JSON
 * @param {string} filePath
 * @param {string} sheetName
 */
export function readExcel(filePath, sheetName) {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);
}