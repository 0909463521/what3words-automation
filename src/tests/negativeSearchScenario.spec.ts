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
import type { SearchTestCase } from "../data/searchTestData";

const negativeTestData: SearchTestCase[] = rawTestData as unknown as SearchTestCase[];

describe("Negative Search Scenarios — what3words Search", () => {
    let searchPage: SearchPage;

    before(async () => {
        searchPage = new SearchPage();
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

    negativeTestData.forEach((tc: SearchTestCase) => {
        it(`${tc.id} | ${tc.description} — input: "${tc.input}"`, async () => {
            await searchPage.searchFor(String(tc.input));
            // allow UI to react
            await browser.pause(500);

            const results = await searchPage.searchResultList();
            await expect(results).toBeElementsArrayOfSize(0);

        });
    });
});

