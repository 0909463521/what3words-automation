export const SEARCH_TYPE = {
  EXACT: "exact",
  SLASHED_3WA: "slashed3wa",
  PARTIAL_3WA: "partial3wa",
  FULL_ADDRESS: "fullAddress",
  INVALID: "invalid",
  INCOMPLETE: "incomplete",
  SPECIAL_CHARS: "specialChars",
  EMPTY_SEARCH: "emptySearch",
} as const;

export type SearchType = typeof SEARCH_TYPE[keyof typeof SEARCH_TYPE];

export default SEARCH_TYPE;
