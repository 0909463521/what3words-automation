import { BasePage } from "./BasePage";

export class SharePage extends BasePage {
  get copyChip(): Promise<WebdriverIO.Element> {
    return $('//*[@resource-id="android:id/sem_chooser_chip_button1"]') as Promise<WebdriverIO.Element>;
  }

  get smsGridItem(): Promise<WebdriverIO.Element> {
    return $('(//android.widget.LinearLayout[@resource-id="android:id/sem_chooser_grid_item_view"])[4]') as Promise<WebdriverIO.Element>;
  }

  async tapCopyChip(): Promise<void> {
    const el = await this.copyChip;
    await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
    await el.waitForEnabled({ timeout: this.DEFAULT_TIMEOUT });
    await this.tapElement(el);
  }

  async tapSmsGridItem(): Promise<void> {
    const el = await this.smsGridItem;
    await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
    await el.waitForEnabled({ timeout: this.DEFAULT_TIMEOUT });
    await this.tapElement(el);
  }
}
