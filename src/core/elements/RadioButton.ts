import { Page } from '@playwright/test';
import { BaseElement } from './BaseElement';
import { IElementOptions } from '../../types/IElementOptions';
import { ElementSelector } from '../../types/IDriverContext';

export class RadioButton extends BaseElement {
    constructor(page: Page, selector: ElementSelector) {
      super(page, selector);
    }
  
    public async select(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().check({ force: options.force });
        },
        'select radio button',
        { waitForVisible: true, scrollIntoView: true, ...options }
      );
    }
  
    public async isSelected(options: IElementOptions = {}): Promise<boolean> {
      return this.executeWithRetry(
        async () => {
          return await this.getLocator().isChecked();
        },
        'check if radio button is selected',
        options
      );
    }

    public async getValue(options: IElementOptions = {}): Promise<string | null> {
      return this.executeWithRetry(
        async () => {
          await this.waitForVisible(options.timeout);
          return await this.getLocator().getAttribute('value');
        },
        'get radio button value',
        options
      );
    }

    public async isVisible(options: IElementOptions = {}): Promise<boolean> {
      try {
        const isVisible = await this.getLocator().isVisible({ timeout: options.timeout || 5000 });
        return isVisible;
      } catch (error) {
        if (options.stopOnError === false) {
          return false;
        }
        throw error;
      }
    }
}