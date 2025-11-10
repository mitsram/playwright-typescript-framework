import { Page } from '@playwright/test';
import { BaseElement } from './BaseElement';
import { IElementOptions } from '../../types/IElementOptions';
import { ElementSelector } from '../../types/IDriverContext';

export class DatePicker extends BaseElement {
    constructor(page: Page, selector: ElementSelector) {
      super(page, selector);
    }
  
    public async selectDate(date: string, options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().fill(date);
        },
        'select date',
        { waitForVisible: true, scrollIntoView: true, ...options }
      );
    }
  
    public async getSelectedDate(options: IElementOptions = {}): Promise<string> {
      return this.executeWithRetry(
        async () => {
          return await this.getLocator().inputValue();
        },
        'get selected date',
        options
      );
    }

    public async clear(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().clear({ force: options.force });
        },
        'clear date picker',
        { waitForVisible: true, ...options }
      );
    }

    public async selectToday(options: IElementOptions = {}): Promise<void> {
      const today = new Date().toISOString().split('T')[0];
      await this.selectDate(today, options);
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