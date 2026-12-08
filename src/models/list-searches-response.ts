import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchSummarySchema, type SearchSummary } from "./search-summary.js";

export type ListSearchesResponse = {
  /** A page of search summaries, most recently started first. */
  searchSummaries: SearchSummary[];
  /**
   * The pagination token to use in a subsequent ListSearches call to retrieve the next page. Absent
   * when there are no more searches.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSearchesResponseSchema: Schema<ListSearchesResponse> = s.object<ListSearchesResponse>(
  {
    searchSummaries: s.array(s.lazy(() => searchSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
