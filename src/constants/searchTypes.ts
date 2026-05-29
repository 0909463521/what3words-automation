export const SEARCH_TYPE = {
  EXACT: "exact",
  SLASHED_3WA: "slashed3wa",
  PARTIAL_3WA: "partial3wa",
  FULL_ADDRESS: "fullAddress",
  EXACT_UPPERCASE: "exactuppercase",
  SLASHED_3WA_UPPERCASE: "slashed3wauppercase",
  INVALID: "invalid",
  INCOMPLETE: "incomplete",
  SPECIAL_CHARS: "specialChars",
  EMPTY_SEARCH: "emptySearch",
  SQL_INJECTION: "sqlInjection",
  XSS: "xss",
} as const;

export type SearchType = typeof SEARCH_TYPE[keyof typeof SEARCH_TYPE];

export default SEARCH_TYPE;
