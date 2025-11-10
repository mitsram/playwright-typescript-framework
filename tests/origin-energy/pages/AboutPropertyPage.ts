import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button, DropDown, RadioButton } from '../../../src/core/elements';

export class AboutPropertyPage extends BasePage {
  protected pageUrl = '/property-questions';

  // Define selectors as a private readonly object
  private readonly selectors = {
    propertyHeader: '[data-id="heading"]:has-text("Tell us about the property")',
    progressIndicator: '[data-id="progress-indicator"]',
    secureSiteText: '[data-id="secure-site"]',
    heading: '[data-id="heading"]',
    internetServiceAlert: '[data-id="question-internet-service-info-alert"]',
    internetServiceSelect: '#question-internet-service-select-field',
    connectionDateOption: '#connection-date-option',
    medicalSecurityButton: '#question-medical-security-button',
    goBackButton: '[data-id="property-questions-step:go-back"]',
    nextButton: '[data-id="property-questions-step:next"]'
  };

  public async validateHeaderLabel(): Promise<boolean> {
    const headerText = await TextBox(this.selectors.propertyHeader).getText();
    this.logger.info(`Header text found: ${headerText}`);
    return headerText === 'Tell us about the property';
  }

  /**
   * Check if the property questions page is displayed
   * @returns True if the page is displayed, otherwise false
   */
  public async isDisplayed(): Promise<boolean> {
    try {
      await this.waitForElement(this.selectors.heading);
      return await Button(this.selectors.goBackButton).isVisible();
    } catch (error) {
      this.logger.info('Property Questions Page is not displayed', error);
      return false;
    }
  }

  /**
   * Check if the progress indicator is visible
   * @returns True if the progress indicator is visible
   */
  public async isProgressIndicatorVisible(): Promise<boolean> {
    return await TextBox(this.selectors.progressIndicator).isVisible();
  }

  /**
   * Check if the secure site text is visible
   * @returns True if the secure site text is visible
   */
  public async isSecureSiteTextVisible(): Promise<boolean> {
    return await TextBox(this.selectors.secureSiteText).isVisible();
  }

  /**
   * Check if the internet service alert is visible
   * @returns True if the internet service alert is visible
   */
  public async isInternetServiceAlertVisible(): Promise<boolean> {
    return await TextBox(this.selectors.internetServiceAlert).isVisible();
  }
}