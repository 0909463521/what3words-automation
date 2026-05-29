import { expect } from "chai";

/**
 * AssertionHelper
 *
 * Thin wrappers around Chai `expect` for readable test assertions.
 */
export class AssertionHelper {
  /**
   * Assert that a string contains an expected substring (case-insensitive).
   */
  static containsText(actual: string, expected: string, context = ""): void {
    const message = context
      ? `${context}: expected "${actual}" to contain "${expected}"`
      : `Expected "${actual}" to contain "${expected}"`;
    expect(actual.toLowerCase(), message).to.include(
      expected.toLowerCase()
    );
  }

  /**
   * Assert that a number is greater than zero.
   */
  static isGreaterThanZero(value: number, label = "value"): void {
    expect(value, `${label} should be greater than 0`).to.be.above(0);
  }

  /**
   * Assert that a boolean is true.
   */
  static isTrue(value: boolean, label = "condition"): void {
    expect(value, `${label} should be true`).to.be.true;
  }

  /**
   * Assert an array of strings all contain a prefix (case-insensitive).
   */
  static allContainPrefix(texts: string[], prefix: string): void {
    for (const text of texts) {
      expect(
        text.toLowerCase(),
        `Suggestion "${text}" should contain prefix "${prefix}"`
      ).to.include(prefix.toLowerCase());
    }
  }
}
