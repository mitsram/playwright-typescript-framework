
import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button } from '../../../src/core/elements';

export class LoginPage extends BasePage {

  protected pageUrl = '';

  // Page Element Selectors
  private readonly selectors = {
    usernameField: '#user-name',
    passwordField: '#password',
    loginButton: '#login-button',
    errorMessage: '.error-message-container',
    pageTitle: '.login_logo'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Check if login page is displayed
   */
  public async isDisplayed(): Promise<boolean> {
    try {
      await this.waitForElement(this.selectors.pageTitle);
      return await Button(this.selectors.loginButton).isVisible();
    } catch (error) {
      return false;
    }
  }

  /**
   * Perform login action
   */
  public async login(username: string, password: string): Promise<void> {
    this.logger.info(`Attempting login with username: ${username}`);    
    
    await TextBox(this.selectors.usernameField).fill(username);
    await TextBox(this.selectors.passwordField).fill(password);
    await Button(this.selectors.loginButton).click();

    await this.waitActions.waitForLoadState('networkidle');
    
    this.logger.info('Login action completed');
  }

  /**
   * Quick login helper method
   */
  public async quickLogin(username: string, password: string): Promise<void> {
    await this.navigate();
    await this.login(username, password);
  }
  
  /**
   * Get error message
   */
  public async getErrorMessage(): Promise<string> {
    return await Button(this.selectors.errorMessage).getText();
  }

  /**
   * Check if error message is displayed
   */
  public async isErrorDisplayed(): Promise<boolean> {
    return await Button(this.selectors.errorMessage).isVisible({ stopOnError: false });
  }  

  /**
   * Clear login form
   */
  public async clearForm(): Promise<void> {
    await TextBox(this.selectors.usernameField).clear();
    await TextBox(this.selectors.passwordField).clear();
  }

  /**
   * Get username field value
   */
  public async getUsernameValue(): Promise<string> {
    return await TextBox(this.selectors.usernameField).getValue();
  }

  /**
   * Type username slowly (with delay)
   */
  public async typeUsername(username: string, delay: number = 100): Promise<void> {
    await TextBox(this.selectors.usernameField).type(username, delay);
  }

  /**
   * Check if login button is enabled
   */
  public async isLoginButtonEnabled(): Promise<boolean> {
    return await Button(this.selectors.loginButton).isEnabled();
  }

  /**
   * Hover over login button
   */
  public async hoverLoginButton(): Promise<void> {
    await Button(this.selectors.loginButton).hover();
  }

  /**
   * Press Enter key in password field
   */
  public async pressEnterInPassword(): Promise<void> {
    await TextBox(this.selectors.passwordField).pressKey('Enter');
  }

  /**
   * Focus on username field
   */
  public async focusUsername(): Promise<void> {
    await TextBox(this.selectors.usernameField).focus();
  }
}