import { BasePage } from "../../../src/core/base/BasePage";

export class HomePage extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public async clickInternetPlans() {
        await this.page.getByRole('link', { name: 'Internet-icon Internet plans' }).click();
    }    
}