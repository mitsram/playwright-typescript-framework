import { BasePage } from "../../../src/core/base/BasePage";

export class SignupPage extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public async clickNotExistingCustomer() {
        await this.page.getByRole('button', { name: 'No' }).click();
    }

    public async iWanTo(option: string) {
        await this.page.getByLabel('I want to').selectOption('newproperty');
    }

    public async clickContinueButton() {
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }
    
}