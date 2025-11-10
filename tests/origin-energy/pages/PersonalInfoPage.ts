import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button } from '../../../src/core/elements';
import { PersonalInfoData } from '../data/model/PersonalInfoData';

export class PersonalInfoPage extends BasePage {
  protected pageUrl = '/personal-info';

  // Define selectors as a private readonly object
  private readonly selectors = {
    firstNameInput: '#first-name',
    surnameInput: '#surname',
    dateOfBirthInput: '#date-of-birth',
    emailInput: '#email-address',
    phoneInput: '#phone-no',
    continueButton: '#continue-button',
    goBackButton: '#go-back-button'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Check if personal info page is displayed
   */
  public async isDisplayed(): Promise<boolean> {
    try {
      await this.waitForElement(this.selectors.firstNameInput);
      return await TextBox(this.selectors.firstNameInput).isVisible();
    } catch (error) {
      return false;
    }
  }

  /**
   * Fill in the personal information form
   * @param data - Data model containing form values
   */
  public async fillPersonalInfo(data: PersonalInfoData): Promise<void> {
    this.logger.info('Filling in personal information', data);

    await TextBox(this.selectors.firstNameInput).fill(data.firstName);
    await TextBox(this.selectors.surnameInput).fill(data.surname);
    await TextBox(this.selectors.dateOfBirthInput).fill(data.dateOfBirth);
    await TextBox(this.selectors.emailInput).fill(data.email);
    await TextBox(this.selectors.phoneInput).fill(data.phone);
  }

  /**
   * Click the continue button
   */
  public async clickContinue(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue' }).click();
    // await Button(this.selectors.continueButton).click();
    // await this.waitActions.waitForLoadState('networkidle');
  }

  /**
   * Click the go back button
   */
  public async clickGoBack(): Promise<void> {
    await Button(this.selectors.goBackButton).click();
  }
}