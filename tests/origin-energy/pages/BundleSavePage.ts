import { BasePage } from "../../../src/core/base/BasePage";

export class BundleSavePage extends BasePage {
    
    protected pageUrl = '';
    
    public isDisplayed(): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public async clickEnterDetailsButton() {
        await this.page.getByRole('button', { name: 'Enter details' }).click();
    }    
}