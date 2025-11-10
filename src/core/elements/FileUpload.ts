import { Page } from '@playwright/test';
import { BaseElement } from './BaseElement';
import { IElementOptions } from '../../types/IElementOptions';
import { ElementSelector } from '../../types/IDriverContext';

export class FileUpload extends BaseElement {
    constructor(page: Page, selector: ElementSelector) {
      super(page, selector);
    }
  
    public async uploadFile(filePath: string | string[], options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.getLocator().setInputFiles(filePath);
        },
        'upload file',
        { waitForVisible: true, ...options }
      );
    }
  
    public async clearFiles(options: IElementOptions = {}): Promise<void> {
      await this.executeWithRetry(
        async () => {
          await this.getLocator().setInputFiles([]);
        },
        'clear uploaded files',
        options
      );
    }

    public async hasFiles(options: IElementOptions = {}): Promise<boolean> {
      return this.executeWithRetry(
        async () => {
          await this.waitForVisible(options.timeout);
          const files = await this.getLocator().evaluate((input: HTMLInputElement) => {
            return input.files ? input.files.length > 0 : false;
          });
          return files;
        },
        'check if files are uploaded',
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