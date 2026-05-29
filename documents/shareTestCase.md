# Share Test Cases — what3words App

These test cases validate the app's native share flow and the contents of the shared payload.

---

## Sample Payload (used in tests)

I’m sharing a what3words address to help you find this specific location. Tap to see exactly where it is:

///conspired.bride.asking
https://w3w.co/conspired.bride.asking

---

### TC-SH-001 — Verify Share button visibility and tap behaviour

- Objective: Confirm the red Share button is visible, gives touch feedback, and opens the native OS Share Sheet when tapped.
- Preconditions: App is running; a location on the map is selected; bottom sheet / result card is visible.
- Steps:
	1. search Phê La Ung Văn Khiêm 
	2. Observe the Share button on the result card.
	3. Tap the Share button.
- Expected Result:
	- The red Share button with the standard share icon is visible on the result card.
	- Tapping the button provides visual touch feedback (pressed state).
	- The native OS Share Sheet appears (chooser with apps / actions). Verify by detecting a known share-chooser element.

Automation notes:
	- Use `pressShareButton()` from `src/pages/BasePage.ts` or the `shareButton` getter in [src/pages/SearchPage.ts](src/pages/SearchPage.ts) to trigger the share action.

---

### TC-SH-002 — Verify default shared payload content (Copy to clipboard)

- Objective: Ensure the default shared payload includes the exact 3-word address and a valid direct w3w hyperlink.
- Preconditions: App is running; a location on the map is selected; bottom sheet / result card is visible.
- Steps:
	1. Tap the Share button to open the OS Share Sheet.
	2. Select the `Copy` (or `Copy to clipboard`) action from the Share Sheet.
	3. Paste the clipboard contents into a text editor (manual) — or, in automation, read the device clipboard programmatically.
- Expected Result:
	- The clipboard contains the exact 3-word address in standard format, e.g. `///retina.rams.clouding` (for this repo use `///conspired.bride.asking`).
	- The clipboard also contains a valid direct w3w hyperlink, e.g. `https://w3w.co/retina.rams.clouding` (or `https://w3w.co/conspired.bride.asking`).

Automation notes:
	- For automated verification use Appium's `getClipboard()` (or platform equivalent) and assert the clipboard string contains both the 3WA and the `w3w.co` URL.
	- Example assertions (pseudocode):

		- clipboardText.includes('///conspired.bride.asking')
		- clipboardText.includes('https://w3w.co/conspired.bride.asking')

---

### TC-SH-003 — Verify sharing to a Messaging app (integration)

- Objective: Confirm that selecting a messaging app from the OS Share Sheet opens the app with the 3-word address and hyperlink pre-populated in the message draft.
- Preconditions: App is running; a location on the map is selected; bottom sheet / result card is visible; a messaging app (SMS, Telegram, etc.) is installed and available in the Share Sheet.
- Steps:
	1. Tap the Share button to open the OS Share Sheet.
	2. Choose a messaging app (e.g., SMS / Samsung Messages / Telegram) from the share actions.
	3. Select a contact and proceed to the message draft screen.
	4. Observe the message input field.
- Expected Result:
	- The messaging app opens and navigates to the message draft for the chosen contact.
	- The message input contains the 3-word address (e.g., `///conspired.bride.asking`) and the direct w3w link `https://w3w.co/conspired.bride.asking`.

Automation notes:
	- Use [src/pages/SharePage.ts](src/pages/SharePage.ts) (`tapSmsGridItem()` or `tapCopyChip()`) if interacting with the chooser, and [src/pages/SmsPage.ts](src/pages/SmsPage.ts) helpers (`isShareMessagePresent()` / `verifyAttachSheetContains()`) to assert message preview contents.
	- On Android automation, the messaging app's compose field can be asserted by locating the app's message input element and checking its `text` value.

---

## References

- Share page object: [src/pages/SharePage.ts](src/pages/SharePage.ts)
- SMS page object: [src/pages/SmsPage.ts](src/pages/SmsPage.ts)

