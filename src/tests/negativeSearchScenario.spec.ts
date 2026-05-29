/**
 * Negative Search Scenarios — what3words App (Data-Driven)
 *
 * Covers:
 *  - TC-007 Search with invalid/non-existent 3-word address
 *  - TC-008 Search with special characters
 *  - TC-009 Empty search submission
 */

import { SearchPage } from "../pages/SearchPage";
import rawTestData from "../data/negativeSearchTestData.json";
import DELAYS from "../constants/delays";
import type { SearchTestCase } from "../data/searchTestData";

const negativeTestData: SearchTestCase[] = rawTestData as unknown as SearchTestCase[];

describe("[negative][search] Negative Search Scenarios — what3words Search", () => {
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

    negativeTestData.forEach((tc: SearchTestCase) => {
        it(`[negative][search] ${tc.id} | ${tc.description} — input: "${tc.input}"`, async () => {
            await searchPage.searchFor(String(tc.input));
            // allow UI to react

            const results = await searchPage.searchResultList();
            await expect(results).toBeElementsArrayOfSize(0);

        });
    });
});

