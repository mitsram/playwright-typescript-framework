import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { TextBox, Button } from '../../../src/core/elements';

export class HomePage extends BasePage {
    protected pageUrl = '/dashboard';
  
    private readonly selectors = {
      welcomeMessage: '.app_logo',
      userMenu: '#user-menu',
      logoutButton: '#logout-btn',
      searchField: '#search',
      notificationBadge: '.notification-badge'
    };
  
    constructor(page: Page) {
      super(page);
    }
  
    public async isDisplayed(): Promise<boolean> {
      try {
        return await Button(this.selectors.welcomeMessage).isVisible();
      } catch (error) {
        return false;
      }
    }
  
    public async getWelcomeMessage(): Promise<string> {
      return await Button(this.selectors.welcomeMessage).getText();
    }
  
    public async logout(): Promise<void> {
      await Button(this.selectors.userMenu).click();
      await Button(this.selectors.logoutButton).click();
      await this.waitActions.waitForUrl(/\/login/);
    }
  
    public async search(query: string): Promise<void> {
      await TextBox(this.selectors.searchField).fill(query);
      await TextBox(this.selectors.searchField).pressKey('Enter');
    }
  
    public async getNotificationCount(): Promise<number> {
      const text = await Button(this.selectors.notificationBadge).getText();
      return parseInt(text) || 0;
    }
}