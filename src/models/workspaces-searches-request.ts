import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchFiltersSchema, type SearchFilters } from "./search-filters.js";
import {
  searchTypeWorkspacesSearchesRequestSchema,
  type SearchTypeWorkspacesSearchesRequest,
} from "./search-type-workspaces-searches-request.js";

export type WorkspacesSearchesRequest = {
  /** The natural-language query describing the data to search for. */
  queryStatement: string;
  /**
   * A unique, case-sensitive identifier you provide to ensure the request is idempotent. Repeating
   * a StartSearch call with the same clientToken returns the original search rather than starting a
   * new one. If omitted, the SDK autogenerates one.
   */
  clientToken?: string;
  /** The search strategy to use. Defaults to QUICK when omitted. */
  searchType?: SearchTypeWorkspacesSearchesRequest;
  searchFilters?: SearchFilters;
  /** An optional caller-supplied identifier used to group related searches together. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesSearchesRequestSchema: Schema<WorkspacesSearchesRequest> =
  s.object<WorkspacesSearchesRequest>(
    {
      queryStatement: s.string(),
      clientToken: s.optional(s.string()),
      searchType: s.optional(s.lazy(() => searchTypeWorkspacesSearchesRequestSchema)),
      searchFilters: s.optional(s.lazy(() => searchFiltersSchema)),
      groupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
