import { BasePage } from "../../../src/core/base/BasePage";

export class AddonsPage extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public async clickNextYourDetailsButton() {
        await this.page.getByRole('button', { name: 'Next: your details' }).click();
    }    
}