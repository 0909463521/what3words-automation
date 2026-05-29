/**
 * Positive Path Scenarios — what3words App  (Data-Driven)
 *
 * Covers:
 *   TC-001  Search by exact, valid 3-word address
 *   TC-002  Search with standard slashes (///)
 *   TC-003  Auto-suggest dropdown functionality
 *   TC-004  Search by traditional Landmark / Address
 *
 */

import { SearchPage } from "../pages/SearchPage";
import rawTestData from "../data/searchTestData.json";
import type { SearchTestCase } from "../data/searchTestData";
import SEARCH_TYPE from "../constants/searchTypes";

const searchTestData: SearchTestCase[] = rawTestData as unknown as SearchTestCase[];

describe("Positive Path Scenarios — what3words Search", () => {
  let searchPage: SearchPage;

  // ─── Suite-level setup ────────────────────────────────────────────────────

  before(async () => {
    searchPage = new SearchPage();
    // Allow the app to fully load before any test starts
    await browser.pause(2000);
  });


  // Teardown: ensure search UI is closed after each test
  afterEach(async () => {
    try {
      const btn = await searchPage.searchBackButton;
      if (await btn.isDisplayed()) {
        await searchPage.pressSearchBack();
      }
    } catch (err) {
      // Search UI not present — nothing to do
    }

  });

  // ─── Data-driven loop ─────────────────────────────────────────────────────

  searchTestData.forEach((tc: SearchTestCase) => {
    it(`${tc.id} | ${tc.description} — input: "${tc.input}"`, async () => {
      switch (tc.searchType) {
        // ── exact 3-word address ──────────────────────────────────────────
        case SEARCH_TYPE.EXACT: {
          await searchPage.searchFor(tc.input);
          const cleaned = tc.input.replace(/^\/+/u, "");
          await searchPage.selectFirstSuggestion(cleaned);
          await expect(await searchPage.resultInformation(String(tc.expectedValue))).toBeDisplayed();
          break;
        }

        // ── ///word.word.word — slash-prefixed 3wa ────────────────────────
        case SEARCH_TYPE.SLASHED_3WA: {
          await searchPage.searchFor(String(tc.input));
          const cleaned = tc.input.replace(/^\/+/u, "");
          await searchPage.selectFirstSuggestion(cleaned);
          await expect(await searchPage.resultInformation(String(tc.expectedValue))).toBeDisplayed();
          break;
        }

        // ── partial prefix → auto-suggest dropdown ────────────────────────
        case SEARCH_TYPE.PARTIAL_3WA: {
          await searchPage.searchFor(String(tc.input));
          await searchPage.selectFirstSuggestion(String(tc.expectedAddressContains));
          await expect(await searchPage.resultInformation(String(tc.expectedValue))).toBeDisplayed();
          break;
        }

        // ── full address / landmark ───────────────────────────────────────
        case SEARCH_TYPE.FULL_ADDRESS: {
          await searchPage.searchFor(String(tc.input));
          await searchPage.selectFirstSuggestion(tc.suggestion ?? tc.input);

          await expect(await searchPage.resultInformation(String(tc.expectedValue))).toBeDisplayed();
          break;
        }

        default: {
          throw new Error(
            `Unknown searchType "${(tc as SearchTestCase).searchType}" in test data`
          );
        }
      }
    });
  });
});
