import { Page } from '@playwright/test';
import { BaseElement } from './BaseElement';
import { IElementOptions } from '../../types/IElementOptions';
import { ElementSelector } from '../../types/IDriverContext';

export class Button extends BaseElement {
  
    constructor(page: Page, selector: ElementSelector) {
      super(page, selector);
    }
  
    public async click(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().click({ force: options.force });
        },
        'click button',
        { waitForVisible: true, scrollIntoView: true, ...options }
      );
    }
  
    public async doubleClick(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().dblclick({ force: options.force });
        },
        'double click button',
        { waitForVisible: true, scrollIntoView: true, ...options }
      );
    }
  
    public async hover(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.getLocator().hover({ force: options.force });
        },
        'hover over button',
        { waitForVisible: true, ...options }
      );
    }

    public async rightClick(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.waitForEnabled(options.timeout);
          await this.getLocator().click({ button: 'right', force: options.force });
        },
        'right click button',
        { waitForVisible: true, scrollIntoView: true, ...options }
      );
    }

    public async getText(options: IElementOptions = {}): Promise<string> {
      return this.executeWithRetry(
        async () => {
          await this.waitForVisible(options.timeout);
          const text = await this.getLocator().textContent();
          return text || '';
        },
        'get button text',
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

    public async isEnabled(options: IElementOptions = {}): Promise<boolean> {
      return this.executeWithRetry(
        async () => {
          await this.waitForVisible(options.timeout);
          return await this.getLocator().isEnabled();
        },
        'check if button is enabled',
        options
      );
    }

    public async getAttribute(attributeName: string, options: IElementOptions = {}): Promise<string | null> {
      return this.executeWithRetry(
        async () => {
          await this.waitForVisible(options.timeout);
          return await this.getLocator().getAttribute(attributeName);
        },
        `get attribute '${attributeName}'`,
        options
      );
    }

    public async forceClick(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.getLocator().click({ force: true });
        },
        'force click button',
        options
      );
    }
  }