import type { Options } from "@wdio/types";
import { URL } from "url";

const platform = process.env.PLATFORM ?? "android";

// Appium server URL (can be set in .env as APPIUM_URL)
const APPIUM_URL = process.env.APPIUM_URL ?? "http://localhost:4723/wd/hub";
const _parsedAppiumUrl = new URL(APPIUM_URL);
const appiumProtocol = _parsedAppiumUrl.protocol.replace(":", "") as "http" | "https";
const appiumHostname = _parsedAppiumUrl.hostname;
const appiumPort = _parsedAppiumUrl.port ? Number(_parsedAppiumUrl.port) : (appiumProtocol === "https" ? 443 : 80);
const appiumPath = _parsedAppiumUrl.pathname || "/wd/hub";

// Reporter selection: use REPORTER env var (e.g. 'spec', 'allure', 'mochawesome')
const REPORTER = (process.env.REPORTER ?? "spec").toLowerCase();
const ENABLE_ALLURE = REPORTER === "allure" || process.env.ALLURE === "true";
const ENABLE_MOCHAWESOME = REPORTER === "mochawesome" || REPORTER === "mochaawesome";

const TEST_REPORTERS: Options.Testrunner["reporters"] = (() => {
  const base: Options.Testrunner["reporters"] = ["spec"];

  if (ENABLE_ALLURE) {
    base.push([
      "allure",
      {
        outputDir: "allure-results",
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ]);
  }

  if (ENABLE_MOCHAWESOME) {
    base.push([
      "mochawesome",
      {
        mochawesome_opts: {
          reportDir: "mochawesome-report",
          reportFilename: "report",
          quiet: true,
          overwrite: true,
          html: true,
          json: true,
        },
      },
    ]);
  }

  return base;
})();

// If `SPAWN_APPIUM` is set to "true", the WDIO appium service will spawn
// a local Appium server. Default is to NOT spawn (assume external Appium).
const SPAWN_APPIUM = process.env.SPAWN_APPIUM === "true";

const appiumServiceOptions = {
  args: {
    relaxedSecurity: true,
  },
  logFileName: "appium.log",
  // Increase wait time for Appium to become ready on slower machines
  waitStart: 120000,
  // If WDIO spawns Appium, ensure it starts on the same port parsed from APPIUM_URL
  port: appiumPort,
};

const androidCapabilities = {
  platformName: "Android",
  "appium:deviceName": "Android Emulator",
  "appium:platformVersion": "13.0",
  "appium:automationName": "UiAutomator2",
  "appium:udid": "R58R93QHBJP",
  "appium:appPackage": "com.what3words.android",
  "appium:appActivity": "com.what3words.android.ui.main.MainActivity",
  "appium:noReset": true,
  "appium:fullReset": false,
  "appium:autoGrantPermissions": true,
} as unknown as WebdriverIO.Capabilities;

const iosCapabilities = {
  platformName: "iOS",
  "appium:deviceName": "iPhone 15",
  "appium:platformVersion": "17.0",
  "appium:automationName": "XCUITest",
  "appium:bundleId": "com.what3words.app",
  "appium:noReset": true,
  "appium:autoAcceptAlerts": true,
} as unknown as WebdriverIO.Capabilities;

export const config: Options.Testrunner = {
  runner: "local",
  protocol: appiumProtocol,
  hostname: appiumHostname,
  port: appiumPort,
  path: appiumPath,

  specs: ["./src/tests/**/*.spec.ts"],

  maxInstances: 1,

  capabilities: [platform === "ios" ? iosCapabilities : androidCapabilities],

  logLevel: "info",

  bail: 0,

  waitforTimeout: 15000,

  connectionRetryTimeout: 120000,

  connectionRetryCount: 3,

  services: SPAWN_APPIUM ? [["appium", appiumServiceOptions]] : [],

  framework: "mocha",

  reporters: TEST_REPORTERS,

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },

  before: async () => {
    // Global setup before all tests
  },

  afterTest: async (test, _context, { passed }) => {
    if (!passed) {
      await (globalThis as any).browser.takeScreenshot();
    }
  },
};
