import { Page } from '@playwright/test';
import { TextField } from './TextField';
import { Button as ButtonClass } from './Button';
import { Checkbox } from './Checkbox';
import { Dropdown } from './Dropdown';
import { RadioButton as RadioButtonClass } from './RadioButton';
import { DatePicker as DatePickerClass } from './DatePicker';
import { FileUpload as FileUploadClass } from './FileUpload';
import { ElementSelector } from '../../types/IDriverContext';

let currentPage: Page;

/**
 * Initialize the current page context
 * This must be called before using any element helpers
 */
export function initializeElementHelpers(page: Page): void {
  currentPage = page;
}

/**
 * Create a TextBox element
 * @example
 * await TextBox('#username').fill('john.doe');
 */
export function TextBox(selector: ElementSelector): TextField {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new TextField(currentPage, selector);
}

/**
 * Create a Button element
 * @example
 * await Button('#submit').click();
 */
export function Button(selector: ElementSelector): ButtonClass {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new ButtonClass(currentPage, selector);
}

/**
 * Create a CheckBox element
 * @example
 * await CheckBox('#terms').check();
 */
export function CheckBox(selector: ElementSelector): Checkbox {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new Checkbox(currentPage, selector);
}

/**
 * Create a DropDown element
 * @example
 * await DropDown('#country').selectByLabel('United States');
 */
export function DropDown(selector: ElementSelector): Dropdown {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new Dropdown(currentPage, selector);
}

/**
 * Create a RadioButton element
 * @example
 * await RadioButton('input[name="gender"][value="male"]').select();
 */
export function RadioButton(selector: ElementSelector): RadioButtonClass {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new RadioButtonClass(currentPage, selector);
}

/**
 * Create a DatePicker element
 * @example
 * await DatePicker('#birthdate').selectDate('1990-01-01');
 */
export function DatePicker(selector: ElementSelector): DatePickerClass {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new DatePickerClass(currentPage, selector);
}

/**
 * Create a FileUpload element
 * @example
 * await FileUpload('#avatar').uploadFile('./path/to/file.jpg');
 */
export function FileUpload(selector: ElementSelector): FileUploadClass {
  if (!currentPage) {
    throw new Error('Element helpers not initialized. Call initializeElementHelpers(page) first.');
  }
  return new FileUploadClass(currentPage, selector);
}
