import { BasePage } from "../../../src/core/base/BasePage";

export class InternetPlansPage extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }    

    public async selectPlan(planName: string) {
        // await this.page.getByRole('button', { name: `Select ${planName} plan` }).click();
        await this.page.getByRole('combobox', { name: 'Enter your address' }).click();
        await this.page.getByRole('combobox', { name: 'Enter your address' }).fill('2/22 Gordon Parade');
        await this.page.getByText('Unit 2 22 Gordon Parade,').click();
        await this.page.getByRole('button', { name: 'Select Plan' }).nth(2).click();
    }
}