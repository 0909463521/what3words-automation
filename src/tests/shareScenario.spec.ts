/**
 * Share Scenarios — what3words App
 *
 * Covers:
 *  TC-SH-001  Verify visibility and tap state of the Share button
 *  TC-SH-002  Verify default shared payload content via Copy chip
 *  TC-SH-003  Verify sharing to SMS and inspect pre-populated message
 */

import { SearchPage } from "../pages/SearchPage";
import { SharePage } from "../pages/SharePage";
import { SmsPage } from "../pages/SmsPage";
import { readClipboardWithRetry } from "../helpers/ClipboardHelper";
import DELAYS from "../constants/delays";

// 3-word address used as the anchor throughout all share tests
const TEST_3WA          = "retina.rams.clouding";
const TEST_3WA_SLASHED  = `///${TEST_3WA}`;
const TEST_3WA_URL      = `https://w3w.co/${TEST_3WA}`;
const SHARE_TEXT_SNIPPET = "I'm sharing a what3words address";
const SMS_RECIPIENT_SUBTEXT = process.env.MY_NUMBER ?? "0909463521";

describe("[share] Share Scenarios — what3words App", () => {
  let searchPage: SearchPage;
  let sharePage: SharePage;
  let smsPage: SmsPage;

  before(async () => {
    searchPage = new SearchPage();
    sharePage = new SharePage();
    smsPage = new SmsPage();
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

  async function openResultCard(): Promise<void> {
    await searchPage.searchFor(TEST_3WA);
    await searchPage.selectFirstSuggestion(TEST_3WA);
  }

  afterEach(async () => {
    try {
      const btn = await searchPage.searchBackButton;
      if (await btn.isDisplayed()) {
        await searchPage.pressSearchBack();
      }
    } catch {
    }
  });

  it("[share] TC-SH-001 | Verify Share button is visible and opens the OS Share Sheet", async () => {
    await openResultCard();

    const shareBtn = await searchPage.shareButton;
    await expect(shareBtn).toBeDisplayed();

    await searchPage.tapElement(shareBtn);

    const copyChip = await sharePage.copyChip;
    const smsItem  = await sharePage.smsGridItem;
    const copyVisible = await copyChip.isDisplayed().catch(() => false);
    const smsVisible = await smsItem.isDisplayed().catch(() => false);
    if (!copyVisible && !smsVisible) {
      throw new Error(
        "Share chooser not visible: neither Copy chip nor SMS grid item found"
      );
    }

    await searchPage.pressBack();
  });

  it("[share] TC-SH-002 | Verify shared payload contains 3WA and w3w link via Copy chip", async () => {
    await openResultCard();

    const shareBtn = await searchPage.shareButton;
    await searchPage.tapElement(shareBtn);

    await sharePage.tapCopyChip();

    const clipboard = await readClipboardWithRetry([TEST_3WA_SLASHED, TEST_3WA_URL], 5000, 300);
    if (!clipboard) {
      throw new Error("Clipboard is empty after copy; expected text to be present.");
    }
    const normalized = clipboard.replace(/\r\n/g, "\n").trim();
    if (!normalized.includes(TEST_3WA_SLASHED)) {
      throw new Error(`Clipboard does not include ${TEST_3WA_SLASHED}; clipboard='${normalized}'`);
    }
    if (!normalized.includes(TEST_3WA_URL)) {
      throw new Error(`Clipboard does not include ${TEST_3WA_URL}; clipboard='${normalized}'`);
    }
  });

  it("[share] TC-SH-003 | Verify sharing via SMS pre-populates 3WA and link in message draft", async () => {
    await openResultCard();

    const shareBtn = await searchPage.shareButton;
    await searchPage.tapElement(shareBtn);

    await sharePage.tapSmsGridItem();

    await smsPage.typeRecipientSearch(SMS_RECIPIENT_SUBTEXT);
    await smsPage.tapSuggestionBySubtext(SMS_RECIPIENT_SUBTEXT);
    await smsPage.tapDone();
    await smsPage.waitForAttachSheetDisplayed();
    await smsPage.hideKeyboard();
 
    const composeText = await smsPage.getMessageEditTextValue();
    const normalizedCompose = composeText.replace(/\r\n/g, "\n").trim();
    if (!normalizedCompose.includes(TEST_3WA_SLASHED)) {
      throw new Error(`Compose field does not include ${TEST_3WA_SLASHED}; compose='${normalizedCompose}'`);
    }
    if (!normalizedCompose.includes(TEST_3WA_URL)) {
      throw new Error(`Compose field does not include ${TEST_3WA_URL}; compose='${normalizedCompose}'`);
    }

    await searchPage.pressBack(2);
  });
});
