# Search Test Cases — what3words Android App

## Overview

These test cases cover the **search functionality** of the what3words Android application.  
All cases are automated using **WebdriverIO v8 + Appium v2 (UiAutomator2)** with **TypeScript / Mocha**.

| Attribute | Value |
|---|---|
| App Package | `com.what3words.android` |
| Main Activity | `com.what3words.android.ui.main.MainActivity` |
| Automation Engine | UiAutomator2 |
| Test Framework | Mocha (via WDIO) |

---

## Positive Path Scenarios

Source file: [`src/tests/positiveSearchScenarios.spec.ts`](../src/tests/positiveSearchScenarios.spec.ts)  
Test data: [`src/data/searchTestData.json`](../src/data/searchTestData.json)

| ID | Description | Input | Search Type | Steps | Expected Outcome |
|---|---|---|---|---|---|
| TC-001 | Search by exact, valid 3-word address | `retina.rams.clouding` | `exact` | 1. Tap Search bar<br>2. Type `retina.rams.clouding`<br>3. Select first suggestion | Result card displays `///retina.rams.clouding` |
| TC-002 | Search with standard slashes (`///`) | `///retina.rams.clouding` | `slashed3wa` | 1. Tap Search bar<br>2. Type `///retina.rams.clouding`<br>3. Select first suggestion | Result card displays `///retina.rams.clouding` |
| TC-003 | Auto-suggest dropdown appears for partial input | `Phe La - Ung Van` | `partial3wa` | 1. Tap Search bar<br>2. Type `Phe La - Ung Van`<br>3. Select suggestion containing `Phe La - Ung Van Khiem` | At least 1 suggestion appears; result card displays `///retina.rams.clouding` |
| TC-004 | Search by traditional landmark / address | `Phê La Ung Văn Khiêm` | `fullAddress` | 1. Tap Search bar<br>2. Type `Phê La Ung Văn Khiêm`<br>3. Select suggestion `Phe La - Ung Van Khiem` | Result card displays `///retina.rams.clouding` |
| TC-005 | Search with uppercase 3-word address (case-insensitive) | `RETINA.RAMS.CLOUDING` | `exact` | 1. Tap Search bar<br>2. Type `RETINA.RAMS.CLOUDING`<br>3. Select first suggestion | App normalises case; result card displays `///retina.rams.clouding` |
| TC-006 | Search with uppercase slashed 3-word address | `///RETINA.RAMS.CLOUDING` | `slashed3wa` | 1. Tap Search bar<br>2. Type `///RETINA.RAMS.CLOUDING`<br>3. Select first suggestion | App normalises case; result card displays `///retina.rams.clouding` |

---

## Negative Scenarios

Source file: [`src/tests/negativeSearchScenario.spec.ts`](../src/tests/negativeSearchScenario.spec.ts)  
Test data: [`src/data/negativeSearchTestData.json`](../src/data/negativeSearchTestData.json)

| ID | Description | Input | Search Type | Steps | Expected Outcome |
|---|---|---|---|---|---|
| TC-007 | Search with invalid / non-existent 3-word address | `asdasd.a3453dasd.asda123` | `invalid` | 1. Tap Search bar<br>2. Type invalid address | No results returned; results list is empty |
| TC-008 | Search with special characters | `clip@apples!leap` | `specialChars` | 1. Tap Search bar<br>2. Type string with special chars | No results returned |
| TC-009 | Empty search submission | _(empty string)_ | `emptySearch` | 1. Tap Search bar<br>2. Submit without typing | No results returned; UI remains idle |
| TC-010 | SQL Injection — syntax error probe | `clip.apples.leap'` | `sqlInjection` | 1. Tap Search bar<br>2. Type SQL fragment | Input treated as literal; no server error or stack trace surfaced |
| TC-011 | SQL Injection — tautology / always-true | `clip.apples.leap' OR '1'='1` | `sqlInjection` | 1. Tap Search bar<br>2. Type tautology payload | Input sanitised; system does not return all entries or bypass logic |
| TC-012 | SQL Injection — comment / query termination | `clip.apples.leap'; --` | `sqlInjection` | 1. Tap Search bar<br>2. Type comment payload | Input handled safely; literal string searched, comment not executed |
| TC-013 | SQL Injection — UNION-based | `' UNION SELECT NULL, NULL, NULL--` | `sqlInjection` | 1. Tap Search bar<br>2. Type UNION payload | Input correctly escaped; no sensitive data or abnormal results exposed |
| TC-014 | XSS injection — script tag | `<script>alert('xss')</script>` | `xss` | 1. Tap Search bar<br>2. Type XSS payload | Input displayed as escaped plain text; no script executed; no results shown |

---

## Test Data Notes

- All positive cases share the same anchor address **`///retina.rams.clouding`** to keep assertions deterministic.
- Negative cases assert that `searchResultsLabel` elements count equals **0**.
- Security injection cases (TC-010 – TC-014) verify the app behaves safely; they do **not** assert a specific UI message, only the absence of dangerous behaviour.
