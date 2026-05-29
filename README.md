# what3words Search Automation

Automated mobile test suite for the **what3words Android application**, covering the search feature end-to-end.

---

## Platform

| Component | Choice |
|---|---|
| **Mobile Platform** | Android (physical device / emulator) |
| **Automation Framework** | [WebdriverIO v8](https://webdriver.io/) + [Appium v2](https://appium.io/) |
| **Driver** | UiAutomator2 |
| **Language** | TypeScript |
| **Test Framework** | Mocha (via `@wdio/mocha-framework`) |
| **Reporters** | Spec (default) · Allure · Mochawesome |

---

## Test Cases

The full test case documents (with ID, description, steps, and expected outcomes) are located at:

- 📄 [`documents/searchTestCase.md`](documents/searchTestCase.md)
- 📄 [`documents/shareTestCase.md`](documents/shareTestCase.md)

### Summary

| Suite | IDs | Count |
|---|---|---|
| Positive Path Scenarios | TC-001 – TC-006 | 6 |
| Negative / Security Scenarios | TC-007 – TC-014 | 8 |
| **Total** | | **14** |

---

## Prerequisites

Make sure the following are installed before running the tests:

| Tool | Version | Install |
|---|---|---|
| Node.js | ≥ 18 LTS | https://nodejs.org |
| npm | ≥ 9 | bundled with Node.js |
| Java (JDK) | ≥ 11 | https://adoptium.net |
| Android SDK / `adb` | Latest | Android Studio → SDK Tools |
| Appium CLI | v2.x | `npm install -g appium` |
| UiAutomator2 driver | Latest | `appium driver install uiautomator2` |

**Android device / emulator requirements:**
- The **what3words** app must be installed (`com.what3words.android`).
- USB Debugging must be enabled on a physical device.
- Run `adb devices` to confirm the device is recognised.

---

## Setup

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd what3words-automation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|---|---|---|
| `APPIUM_URL` | `http://localhost:4723/wd/hub` | Appium server endpoint |
| `PLATFORM` | `android` | Target platform (`android` or `ios`) |
| `SPAWN_APPIUM` | `false` | Set to `true` to let WDIO start Appium automatically |
| `REPORTER` | `spec` | Reporter to use: `spec`, `allure`, or `mochawesome` |

> **Note:** `.env` is git-ignored. Never commit secrets or device credentials.

### 4. Update device capabilities (if needed)

Open [`wdio.conf.ts`](wdio.conf.ts) and update the `androidCapabilities` block to match your device:

```ts
"appium:deviceName": "Android Emulator",   // your device name
"appium:platformVersion": "13.0",           // your Android version
"appium:udid": "R58R93QHBJP",              // adb device serial (adb devices)
```

---

## Executing Tests

### Start Appium (if not using `SPAWN_APPIUM=true`)

```bash
appium --relaxed-security
```

### Run all tests

```bash
npm test
```

### Run only positive scenarios

```bash
npx wdio run wdio.conf.ts --spec src/tests/positiveSearchScenarios.spec.ts
```

### Run only negative / security scenarios

```bash
npx wdio run wdio.conf.ts --spec src/tests/negativeSearchScenario.spec.ts
```

### Run tests by tag (grep)

You can filter tests by the tag markers added to test titles (e.g. `[share]`, `[positive]`, `[negative]`, `[search]`). Use Mocha's `grep` via WDIO to run only matching tests.

Run tests with WDIO directly:

```bash
npx wdio run wdio.conf.ts --mochaOpts.grep "\[share\]"
```

Or pass the grep through `npm` (forward args after `--`):

```bash
npm test -- --mochaOpts.grep "\[positive\]"
```

Notes:
- Use `\[` and `\]` when passing through shells that may interpret brackets; single- or double-quoting may vary by shell (PowerShell vs bash).
- Example tags available: `[share]`, `[positive]`, `[negative]`, `[search]`.

### Run with Allure report

```bash
REPORTER=allure npm test
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

### Run with Mochawesome HTML report (recommended)

The test runner is configured to produce a Mochawesome HTML report automatically when tests complete. Use the npm scripts below to run tests and create the report.

Run full suite (HTML report created on completion):

```bash
npm test
```

Run a single spec (share scenario) and generate the report:

```bash
npm run test:share:report
```

If the HTML report is not present after a run, you can generate it manually from the mochawesome output:

```bash
npm run report:generate
```

Open the generated report (Windows):

```bash
npm run report:open
```

Report location: mochawesome-report/report.html

#### Available NPM scripts

- `npm test`: Run full test suite (`wdio run wdio.conf.ts`).
- `npm run test:android`: Run tests for Android.
- `npm run test:ios`: Run tests for iOS (uses `cross-env PLATFORM=ios`).
- `npm run test:share`: Run the share scenario spec (`src/tests/shareScenario.spec.ts`).
- `npm run test:share:report`: Run `test:share` then `report:generate`.
- `npm run report:generate`: Generate HTML report via `scripts/generate-mochawesome-report.js` (fallback).
- `npm run report:open`: Open `mochawesome-report/report.html` (Windows `start`).

---

## Project Structure

```
what3words-automation/
├── documents/
│   └── searchTestCase.md          # Full test case specifications
├── src/
│   ├── constants/
│   │   └── searchTypes.ts         # Search type enum / constants
│   ├── data/
│   │   ├── searchTestData.json    # Positive test data (TC-001 – TC-006)
│   │   ├── negativeSearchTestData.json  # Negative test data (TC-007 – TC-014)
│   │   └── searchTestData.ts      # Shared TypeScript types
│   ├── helpers/
│   │   └── AssertionHelper.ts     # Chai assertion wrappers
│   ├── pages/
│   │   ├── BasePage.ts            # Shared page-object utilities
│   │   └── SearchPage.ts          # Search screen page object
│   └── tests/
│       ├── positiveSearchScenarios.spec.ts
│       └── negativeSearchScenario.spec.ts
├── .env                           # Local environment config (git-ignored)
├── .env.example                   # Template for environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── wdio.conf.ts                   # WebdriverIO configuration
```

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `adb: command not found` | Add Android SDK `platform-tools` to your `PATH` |
| `Could not find a connected Android device` | Run `adb devices`; ensure USB Debugging is on |
| `Unable to launch app` | Confirm `appPackage` / `appActivity` in `wdio.conf.ts` match the installed APK |
| Appium connection refused | Ensure Appium is running on the port in `APPIUM_URL` |
| Element not found | App UI may have changed — update selectors in `SearchPage.ts` |
