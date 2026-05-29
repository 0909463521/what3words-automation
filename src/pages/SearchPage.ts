import { BasePage } from "./BasePage";

/**
 * SearchPage
 *
 * Page Object for the what3words app search flow.
 * All element selectors are defined as getters so they are
 * resolved lazily at runtime — this avoids stale-element issues.
 *
 * Selectors use the cross-platform ~accessibility-id strategy
 * where possible; XPath is used as a fallback.
 * Update the selectors to match the real app's resource-ids / labels.
 */
export class SearchPage extends BasePage {
  // ─── Element Selectors ──────────────────────────────────────────────────────

  get searchBar(): Promise<WebdriverIO.Element> {
    return $('//android.widget.TextView[@text="Search"]') as Promise<WebdriverIO.Element>;
  }

  get searchInput(): Promise<WebdriverIO.Element> {
    return $('//android.widget.EditText[@resource-id="com.what3words.android:id/mapSearchEditText"]') as Promise<WebdriverIO.Element>;
  }

  /**
   * First (top) item in the auto-suggest dropdown by visible text.
   * Returns the suggestion element that matches the provided text.
   */
  firstSuggestionItem(searchName: string): Promise<WebdriverIO.Element> {
    return $(
      `//android.widget.TextView[@text="${searchName}"]`
    ) as Promise<WebdriverIO.Element>;
  }

  /** All suggestion items currently visible in the dropdown */
  get allSuggestionItems(): Promise<WebdriverIO.ElementArray> {
    return $$(
      '(//android.view.ViewGroup[@resource-id="com.what3words.android:id/searchItem"])[1]'
    ) as Promise<WebdriverIO.ElementArray>;
  }

  resultInformation(threeWordAddress: string): Promise<WebdriverIO.Element> {
    return $(`//android.widget.TextView[@text="${threeWordAddress}"]`) as Promise<WebdriverIO.Element>;
  }

  searchResultList(): Promise<WebdriverIO.ElementArray> {
    return $$('//android.widget.TextView[@resource-id="com.what3words.android:id/searchResultsLabel"]') as Promise<WebdriverIO.ElementArray>;
  }

  /** Back / close button shown in the search UI (accessibility id = "Back") */
  get searchBackButton(): Promise<WebdriverIO.Element> {
    return $('~Back') as Promise<WebdriverIO.Element>;
  }
  // ─── Actions ────────────────────────────────────────────────────────────────

  /**
   * Type a query into the search bar.
   * Does NOT submit — use {@link submitSearch} to press Enter afterwards.
   */
  async typeInSearchBar(query: string): Promise<void> {
    const bar = await this.searchInput;
    await this.clearAndType(bar, query);
  }

  /**
   * Submit the current search query by pressing the Enter key.
   */
  async submitSearch(): Promise<void> {
    await this.pressEnter();
  }

  /**
   * Type a query and immediately submit it.
   */
  async searchFor(query: string): Promise<void> {
    await this.tapElement(await this.searchBar);
    await this.typeInSearchBar(query);
  }

  /**
   * Wait for the auto-suggest dropdown to appear with at least one item.
   * @param timeoutMs  Maximum time to wait in milliseconds (default 10 s).
   */
  async waitForSuggestions(timeoutMs = 10_000): Promise<void> {
    await browser.waitUntil(
      async () => {
        const items = await this.allSuggestionItems;
        return items.length > 0;
      },
      {
        timeout: timeoutMs,
        timeoutMsg: "Auto-suggest dropdown did not appear within the timeout",
        interval: 500,
      }
    );
  }

  /**
   * Select the very first suggestion in the dropdown.
   */
  async selectFirstSuggestion(searchName: string): Promise<void> {
    const first = await this.firstSuggestionItem(searchName);
    await this.tapElement(first);
  }

  /** Tap the Search UI Back button to close/cancel search */
  async pressSearchBack(): Promise<void> {
    const btn = await this.searchBackButton;
    await btn.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
    await btn.waitForEnabled({ timeout: this.DEFAULT_TIMEOUT });
    await this.tapElement(btn);
  }

}
