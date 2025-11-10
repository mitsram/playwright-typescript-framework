import { Page, APIRequestContext } from '@playwright/test';
import { PersonalInfoPage } from '../pages/PersonalInfoPage';
import { OperationMethod } from '../../../src/enums/OperationMethod';
import { PersonalInfoData } from '../data/model/PersonalInfoData';
import { HomePage } from '../pages/HomePage';
import { InternetPlansPage } from '../pages/InternetPlansPage';
import { SignupPage } from '../pages/SignupPage';
import { BundleSavePage } from '../pages/BundleSavePage';
import { AddonsPage } from '../pages/AddonsPage';
import { PopupDialog } from '../pages/PopupDialog';
import { AboutPropertyPage } from '../pages/AboutPropertyPage';

export class SignupWorkflows {  
  private readonly homePage : HomePage;
  private readonly internetPlansPage : InternetPlansPage;
  private readonly signupPage : SignupPage;
  private readonly bundleSavePage : BundleSavePage;
  private readonly addonsPage : AddonsPage;
  private readonly popup : PopupDialog;
  private readonly personalInfoPage: PersonalInfoPage;
  private readonly aboutPropertyPage: AboutPropertyPage;

  constructor(private readonly pageContext: Page) {
    // Initialize the pages
    this.homePage = new HomePage(pageContext);
    this.internetPlansPage = new InternetPlansPage(pageContext);
    this.signupPage = new SignupPage(pageContext);
    this.bundleSavePage = new BundleSavePage(pageContext);
    this.addonsPage = new AddonsPage(pageContext);
    this.popup = new PopupDialog(pageContext);
    this.personalInfoPage = new PersonalInfoPage(pageContext);
    this.aboutPropertyPage = new AboutPropertyPage(pageContext);
  }

  async signupInternetPlan(data: PersonalInfoData, method: OperationMethod): Promise<boolean> {

    switch (method) {
      case OperationMethod.UI:
        await this.internetPlansPage.selectPlan('Everyday Opticomm 25/10');
        await this.signupPage.clickNotExistingCustomer();
        await this.signupPage.iWanTo('newproperty');
        await this.signupPage.clickContinueButton();
        await this.bundleSavePage.clickEnterDetailsButton();
        await this.addonsPage.clickNextYourDetailsButton();
        await this.popup.clickContinueWithoutPointsButton();
        await this.personalInfoPage.fillPersonalInfo(data);
        await this.personalInfoPage.clickContinue();
        return await this.aboutPropertyPage.validateHeaderLabel();        

      case OperationMethod.API:
        // Implement API logic if applicable
        return true;

      default:
        throw new Error(`Unsupported operation method: ${method}`);
    }
  }

  async verifyPersonalInfo(expected: PersonalInfoData): Promise<boolean> {
    // Implement verification logic if applicable
    return true;
  }


  async cleanup(): Promise<void> {
    // Implement cleanup logic if applicable
  }
}