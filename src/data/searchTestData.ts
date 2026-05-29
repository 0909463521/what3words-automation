import type { SearchType } from "../constants/searchTypes";
export type { SearchType };

export type SearchTestCase = {
  id: string;
  description: string;
  input: string;
  searchType: SearchType;
  expectedValue?: string;
  expectedAddressContains?: string;
  suggestion?: string;
  // optional helper for negative cases
  expectedNoResultsText?: string;
  // optional expected behaviour description for security/injection cases
  expectedBehavior?: string;
};

export default {} as SearchTestCase[];
