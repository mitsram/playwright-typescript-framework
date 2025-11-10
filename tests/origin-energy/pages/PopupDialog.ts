import { BasePage } from "../../../src/core/base/BasePage";

export class PopupDialog extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public async clickContinueWithoutPointsButton() {
        await this.page.getByRole('button', { name: 'Continue without points' }).click();
    }    
}