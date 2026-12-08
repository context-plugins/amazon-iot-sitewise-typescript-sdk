import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listSearchesFiltersSchema, type ListSearchesFilters } from "./list-searches-filters.js";

export type WorkspacesSearchesListRequest = {
  /**
   * The maximum number of searches to return in a single page. Valid range is 1 to 1,000; if
   * omitted, a service-defined default is used.
   */
  maxResults?: number;
  /**
   * The pagination token returned by a previous ListSearches call. Provide it to retrieve the next
   * page; omit it to retrieve the first page.
   */
  nextToken?: string;
  listSearchesFilters?: ListSearchesFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesSearchesListRequestSchema: Schema<WorkspacesSearchesListRequest> =
  s.object<WorkspacesSearchesListRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      listSearchesFilters: s.optional(s.lazy(() => listSearchesFiltersSchema)),
    },
    { additionalProperties: s.json() },
  );
