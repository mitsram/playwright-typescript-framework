import { Page } from '@playwright/test';
import { BasePage } from '../../../src/core/base/BasePage';
import { 
  TextBox, 
  Button, 
  CheckBox, 
  DropDown, 
  RadioButton, 
  DatePicker, 
  FileUpload 
} from '../../../src/core/elements';

export class UserFormPage extends BasePage {
    protected pageUrl = '/users/new';
  
    private readonly selectors = {
      firstNameField: '#firstName',
      lastNameField: '#lastName',
      emailField: '#email',
      phoneField: '#phone',
      roleDropdown: '#role',
      countryDropdown: '#country',
      statusCheckbox: '#active',
      birthDatePicker: '#birthDate',
      profilePictureUpload: '#profilePicture',
      genderRadioMale: 'input[name="gender"][value="male"]',
      genderRadioFemale: 'input[name="gender"][value="female"]',
      submitButton: '#submit-btn',
      cancelButton: '#cancel-btn'
    };
  
    constructor(page: Page) {
      super(page);
    }
  
    public async isDisplayed(): Promise<boolean> {
      return await TextBox(this.selectors.firstNameField).isVisible();
    }
  
    /**
     * Fill complete user form - Clean fluent syntax
     */
    public async fillUserForm(userData: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      role: string;
      country: string;
      active?: boolean;
      birthDate?: string;
      gender?: 'male' | 'female';
      profilePicture?: string;
    }): Promise<void> {
      this.logger.info('Filling user form', userData);
  
      // Fill required text fields
      await TextBox(this.selectors.firstNameField).fill(userData.firstName);
      await TextBox(this.selectors.lastNameField).fill(userData.lastName);
      await TextBox(this.selectors.emailField).fill(userData.email);
  
      // Fill optional phone field
      if (userData.phone) {
        await TextBox(this.selectors.phoneField).fill(userData.phone);
      }
  
      // Select role from dropdown
      await DropDown(this.selectors.roleDropdown).selectByLabel(userData.role);
  
      // Select country from dropdown
      await DropDown(this.selectors.countryDropdown).selectByLabel(userData.country);
  
      // Set active status
      if (userData.active !== undefined) {
        if (userData.active) {
          await CheckBox(this.selectors.statusCheckbox).check();
        } else {
          await CheckBox(this.selectors.statusCheckbox).uncheck();
        }
      }
  
      // Select birth date
      if (userData.birthDate) {
        await DatePicker(this.selectors.birthDatePicker).selectDate(userData.birthDate);
      }
  
      // Select gender
      if (userData.gender === 'male') {
        await RadioButton(this.selectors.genderRadioMale).select();
      } else if (userData.gender === 'female') {
        await RadioButton(this.selectors.genderRadioFemale).select();
      }
  
      // Upload profile picture
      if (userData.profilePicture) {
        await FileUpload(this.selectors.profilePictureUpload).uploadFile(userData.profilePicture);
      }
  
      this.logger.info('User form filled successfully');
    }
  
    public async submitForm(): Promise<void> {
      await Button(this.selectors.submitButton).click();
      await this.waitActions.waitForLoadState('networkidle');
    }
  
    public async cancelForm(): Promise<void> {
      await Button(this.selectors.cancelButton).click();
    }
  
    public async createUser(userData: any): Promise<void> {
      await this.navigate();
      await this.fillUserForm(userData);
      await this.submitForm();
    }

    /**
     * Get form values for verification
     */
    public async getFormValues(): Promise<{
      firstName: string;
      lastName: string;
      email: string;
      role: string;
      country: string;
      isActive: boolean;
    }> {
      return {
        firstName: await TextBox(this.selectors.firstNameField).getValue(),
        lastName: await TextBox(this.selectors.lastNameField).getValue(),
        email: await TextBox(this.selectors.emailField).getValue(),
        role: await DropDown(this.selectors.roleDropdown).getSelectedValue(),
        country: await DropDown(this.selectors.countryDropdown).getSelectedValue(),
        isActive: await CheckBox(this.selectors.statusCheckbox).isChecked()
      };
    }

    /**
     * Clear all form fields
     */
    public async clearForm(): Promise<void> {
      await TextBox(this.selectors.firstNameField).clear();
      await TextBox(this.selectors.lastNameField).clear();
      await TextBox(this.selectors.emailField).clear();
      await TextBox(this.selectors.phoneField).clear();
    }

    /**
     * Check if submit button is enabled
     */
    public async isSubmitEnabled(): Promise<boolean> {
      return await Button(this.selectors.submitButton).isEnabled();
    }

    /**
     * Get selected gender
     */
    public async getSelectedGender(): Promise<'male' | 'female' | null> {
      const isMaleSelected = await RadioButton(this.selectors.genderRadioMale).isSelected();
      if (isMaleSelected) return 'male';
      
      const isFemaleSelected = await RadioButton(this.selectors.genderRadioFemale).isSelected();
      if (isFemaleSelected) return 'female';
      
      return null;
    }
  }