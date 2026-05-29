import { BasePage } from "./BasePage";

export class SmsPage extends BasePage {
	/** Search input inside the Messages app */
	get searchInput(): Promise<WebdriverIO.Element> {
		return $('//android.widget.EditText[@resource-id="com.samsung.android.messaging:id/search_src_text"]') as Promise<WebdriverIO.Element>;
	}

	get suggestionItems(): Promise<WebdriverIO.ElementArray> {
		return $$('//android.widget.TextView[@resource-id="com.samsung.android.messaging:id/contact_list_item_sub"]') as Promise<WebdriverIO.ElementArray>;
	}

	suggestionItem(subtext: string): Promise<WebdriverIO.Element> {
		return $(`//android.widget.TextView[@resource-id="com.samsung.android.messaging:id/contact_list_item_sub" and contains(@text, "${subtext}")]`) as Promise<WebdriverIO.Element>;
	}

	get doneButton(): Promise<WebdriverIO.Element> {
		return $('//*[@resource-id="com.samsung.android.messaging:id/sliding_tabs"]') as Promise<WebdriverIO.Element>;
	}

	get attachSheet(): Promise<WebdriverIO.Element> {
		return $('//android.view.ViewGroup[@resource-id="com.samsung.android.messaging:id/attachsheet"]') as Promise<WebdriverIO.Element>;
	}

	get messagePreview(): Promise<WebdriverIO.Element> {
    return $('//android.widget.TextView[contains(@text, "what3words") or contains(@text, "retina.rams.clouding") or contains(@text, "w3w.co")]') as Promise<WebdriverIO.Element>;
	}

	get messageEditText(): Promise<WebdriverIO.Element> {
		return $('//android.widget.EditText[@resource-id="com.samsung.android.messaging:id/message_edit_text"]') as Promise<WebdriverIO.Element>;
	}

	async getMessageEditTextValue(): Promise<string> {
		const el = await this.messageEditText;
		await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
		return await el.getText();
	}

	// ─── Actions ───────────────────────────────────────────────────────────

	async typeRecipientSearch(query: string): Promise<void> {
		const el = await this.searchInput;
		await this.clearAndType(el, query);
	}

	async tapSuggestionBySubtext(subtext: string): Promise<void> {
		const el = await this.suggestionItem(subtext);
		await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
		await this.tapElement(el);
	}

	async tapDone(): Promise<void> {
		const btn = await this.doneButton;
		await btn.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
		await this.tapElement(btn);
	}

	async waitForAttachSheetDisplayed() {
		const el = await this.attachSheet;
		await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
	}

	async verifyAttachSheetContains(expected: string): Promise<void> {
		const el = await this.attachSheet;
		await el.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
		await expect(el).toHaveTextContaining(expected);
	}

	async isShareMessagePresent(expectedSnippet: string): Promise<boolean> {
		try {
			const el = await this.messagePreview;
			await el.waitForDisplayed({ timeout: 2000 });
			const txt = await el.getText();
			return txt.includes(expectedSnippet);
		} catch {
			return false;
		}
	}
}

