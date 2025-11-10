import { Page } from '@playwright/test';
import { BaseElement } from './BaseElement';
import { IElementOptions } from '../../types/IElementOptions';
import { ElementSelector } from '../../types/IDriverContext';

export class TextField extends BaseElement {
  constructor(page: Page, selector: ElementSelector) {
    super(page, selector);
  }

  public async fill(value: string, options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.waitForEnabled(options.timeout);
        await this.getLocator().fill(value, { force: options.force });
      },
      'fill text field',
      { waitForVisible: true, scrollIntoView: true, ...options }
    );
  }

  public async clear(options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.waitForEnabled(options.timeout);
        await this.getLocator().clear({ force: options.force });
      },
      'clear text field',
      { waitForVisible: true, ...options }
    );
  }

  public async type(text: string, delay: number = 50, options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.waitForEnabled(options.timeout);
        await this.getLocator().type(text, { delay });
      },
      'type into text field',
      { waitForVisible: true, scrollIntoView: true, ...options }
    );
  }

  public async getValue(options: IElementOptions = {}): Promise<string> {
    return this.executeWithRetry(
      async () => {
        const value = await this.getLocator().inputValue();
        return value;
      },
      'get text field value',
      options
    );
  }

  public async pressKey(key: string, options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.getLocator().press(key);
      },
      `press key '${key}'`,
      options
    );
  }

  public async focus(options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.waitForVisible(options.timeout);
        await this.getLocator().focus();
      },
      'focus on text field',
      options
    );
  }

  public async blur(options: IElementOptions = {}): Promise<void> {
    await this.executeWithRetry(
      async () => {
        await this.getLocator().blur();
      },
      'blur text field',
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