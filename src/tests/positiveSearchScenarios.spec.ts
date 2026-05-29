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

describe("[positive][search] Positive Path Scenarios — what3words Search", () => {
  let searchPage: SearchPage;


  before(async () => {
    searchPage = new SearchPage();
    try {
      const platform = process.env.PLATFORM ?? "android";
      if (platform === "android") {
        await (driver as any).execute("mobile: activateApp", { appId: "com.what3words.android" });
      } else {
        await (driver as any).execute("mobile: launchApp", { bundleId: "com.what3words.app" });
      }
    } catch {
    }
  });


  afterEach(async () => {
    try {
      const btn = await searchPage.searchBackButton;
      if (await btn.isDisplayed()) {
        await searchPage.pressSearchBack();
      }
    } catch (err) {
    }

  });

  searchTestData.forEach((tc: SearchTestCase) => {
    it(`[positive][search] ${tc.id} | ${tc.description} — input: "${tc.input}"`, async () => {
      console.log(`DEBUG: Running ${tc.id} with searchType='${tc.searchType}'`);
      switch (tc.searchType) {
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

        // ── exact uppercase 3-word address ───────────────────────────────
        case SEARCH_TYPE.EXACT_UPPERCASE: {
          await searchPage.searchFor(tc.input);
          const cleaned = String(tc.expectedValue).replace(/^\/+/u, "");
          await searchPage.selectFirstSuggestion(cleaned);
          await expect(await searchPage.resultInformation(String(tc.expectedValue))).toBeDisplayed();
          break;
        }

        // ── ///word.word.word uppercase — slash-prefixed 3wa ─────────────
        case SEARCH_TYPE.SLASHED_3WA_UPPERCASE: {
          await searchPage.searchFor(String(tc.input));
          const cleaned = String(tc.expectedValue).replace(/^\/+/u, "");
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
