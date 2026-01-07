import * as util from '../utils/utilclass.js';

const selectors = {
    firstNameInput: '//form[@id="userForm"]//input[@id="firstName"]',
    lastNameInput: '//form[@id="userForm"]//input[@id="lastName"]',
    genderMaleToggleSwitch: (gender) =>
    `//label[text() = "${gender}"]`,
    mobileNumberInput: '//form[@id="userForm"]//input[@id="userNumber"]',
    submitButton: '//button[@id="submit"]',
    closeModalButton: '//button[@id="closeLargeModal"]',
    nameValidationMessage: (fullName) =>
    `//div[@class="modal-content"]//tbody//tr[1]//td[2][text()="${fullName}"]`,
    genderValidationMessage: (gender) =>
    `//div[@class="modal-content"]//tbody//tr[3]//td[2][text()="${gender}"]`,
    mobileValidationMessage: (mobile) =>
    `//div[@class="modal-content"]//tbody//tr[4]//td[2][text()="${mobile}"]`,
    };

export async function openPracticeForm(page) {
    await page.setViewportSize({ width: 1536, height: 900 });
    await page.goto(process.env.BASE_URL + '/automation-practice-form', {
        waitUntil: 'domcontentloaded'
    });
}

export async function fillPracticeForm(page, data) {
  if (data.firstName) {
    await util.inputField(
      page,
      selectors.firstNameInput,
      data.firstName,
      0
    );
  }

  if (data.lastName) {
    await util.inputField(
      page,
      selectors.lastNameInput,
      data.lastName,
      0
    );
  }

  if (data.gender) {
    await page.locator(selectors.genderMaleToggleSwitch(data.gender)).click();
  }

  if (data.mobile) {
    await util.inputField(
      page,
      selectors.mobileNumberInput,
      data.mobile,
      0
    );
  }
}

export async function submitForm(page, data) {
    await page.locator(selectors.submitButton).click();
    await util.waitUntilExist(
      page,
      selectors.closeModalButton,
      1000,
      true
    );

    if (data.firstName && data.lastName) {
        const fullName = `${data.firstName} ${data.lastName}`;
        await page.waitForSelector(selectors.nameValidationMessage(fullName), { timeout: 1000 });
    }

    await page.waitForSelector(selectors.genderValidationMessage(data.gender), { timeout: 1000 });
    await page.waitForSelector(selectors.mobileValidationMessage(data.mobile), { timeout: 1000 });

    await page.locator(selectors.closeModalButton).click();
    // Cara pakai:
    await util.waitUntilLocatorNotExist(page, selectors.closeModalButton, { 
    timeout: 1000, 
    interval: 50 
    });
}

