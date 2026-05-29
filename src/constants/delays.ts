/**
 * Centralized delay values to avoid hard-coded timeouts across tests.
 */
export const DELAYS = {
  TINY: 200,
  SHORT: 500,
  MEDIUM: 800,
  DEFAULT: 1000,
  LONG: 1500,
} as const;

export default DELAYS;
