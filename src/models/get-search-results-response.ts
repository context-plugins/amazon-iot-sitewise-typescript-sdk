import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchResultSchema, type SearchResult } from "./search-result.js";

export type GetSearchResultsResponse = {
  /** A page of search results, ordered by descending relevance score. */
  searchResults: SearchResult[];
  /**
   * The pagination token to use in a subsequent GetSearchResults call to retrieve the next page.
   * Absent when there are no more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSearchResultsResponseSchema: Schema<GetSearchResultsResponse> =
  s.object<GetSearchResultsResponse>(
    {
      searchResults: s.array(s.lazy(() => searchResultSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
