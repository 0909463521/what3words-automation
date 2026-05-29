
import DELAYS from "../constants/delays";
export abstract class BasePage {
  protected readonly DEFAULT_TIMEOUT = 15_000;

  /** Wait until an element exists and is displayed */
  async waitForDisplayed(
    element: WebdriverIO.Element,
    timeout: number = this.DEFAULT_TIMEOUT
  ): Promise<void> {
    await element.waitForDisplayed({ timeout });
  }

  /** Wait until an element is clickable, then tap/click it */
  async tapElement(element: WebdriverIO.Element): Promise<void> {
    await element.waitForEnabled({ timeout: this.DEFAULT_TIMEOUT });
    await $(element).click();
  }

  /**
   * Click an element and retry until a target element becomes visible.
   *
   * clickTarget and visibleTarget may be:
   *  - a `WebdriverIO.Element`
   *  - a `Promise<WebdriverIO.Element>` (e.g. an awaited getter)
   *  - a function that returns `Promise<WebdriverIO.Element>` (recommended for dynamic elements)
   */
  async clickUntilVisible(
    clickTarget: WebdriverIO.Element | Promise<WebdriverIO.Element> | (() => Promise<WebdriverIO.Element>),
    visibleTarget: WebdriverIO.Element | Promise<WebdriverIO.Element> | (() => Promise<WebdriverIO.Element>),
    retries: number = 3,
    waitForMs: number = this.DEFAULT_TIMEOUT,
    intervalMs: number = DELAYS.SHORT
  ): Promise<void> {
    const resolve = async (t: any) => {
      if (typeof t === "function") return await t();
      return await t;
    };

    for (let attempt = 1; attempt <= retries; attempt++) {
      const clickEl = await resolve(clickTarget);

      try {
        // use the robust tapElement helper which performs waits before tapping
        await this.tapElement(clickEl);
      } catch (err) {
        // continue to waiting/checking below — we'll retry if visible target doesn't appear
      }

      try {
        const visibleEl = await resolve(visibleTarget);
        await visibleEl.waitForDisplayed({ timeout: waitForMs });
        return; // success
      } catch (err) {
        if (attempt === retries) {
          throw new Error(
            `clickUntilVisible: target did not become visible after ${retries} attempts: ${err}`
          );
        }
        // throttle between retries
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    }
  }

  /** Clear a field then type text into it */
  async clearAndType(
    element: WebdriverIO.Element,
    text: string
  ): Promise<void> {
    const value = String(text ?? "");
    await element.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
    await element.clearValue();
    // Log the exact value being sent to the element (JSON.stringify to reveal invisible chars)
    // eslint-disable-next-line no-console
    console.log("clearAndType setValue ->", JSON.stringify(value));
    await element.setValue(value);
  }

  /** Hide the on-screen keyboard if visible */
  async hideKeyboard(): Promise<void> {
    try {
      await driver.hideKeyboard();
    } catch {
      // Keyboard might already be hidden — safe to ignore
    }
  }

  /** Press the Enter / Search key on the soft keyboard */
  async pressEnter(): Promise<void> {
    await driver.pressKeyCode(66); // Android key code for ENTER
  }

  /**
   * Press the device Back button.
   * On Android this will use KEYCODE_BACK (4); falls back to driver.back()/browser.back().
   * @param times number of times to press the back button (default 1)
   */
  async pressBack(times = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      try {
        // Prefer driver.back() if available (cross-platform)
        if (typeof (driver as any).back === "function") {
          await (driver as any).back();
        } else if (typeof (driver as any).pressKeyCode === "function") {
          // Android back key
          await (driver as any).pressKeyCode(4);
        } else {
          await browser.back();
        }
      } catch {
        // ignore errors — best-effort back press
      }

      if (i < times - 1) await this.pause(DELAYS.TINY);
    }
  }

    async pressShareButton(): Promise<void> {
      const btn = await $('//android.widget.TextView[@text="Share"]') as WebdriverIO.Element;
      await btn.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT });
      await btn.waitForEnabled({ timeout: this.DEFAULT_TIMEOUT });
      await this.tapElement(btn);
    }

  /** Pause execution for a fixed number of milliseconds */
  async pause(ms: number): Promise<void> {
    await new Promise((r) => setTimeout(r, ms));
  }
}
