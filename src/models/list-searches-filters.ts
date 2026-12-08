import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchTypeFilterSchema, type SearchTypeFilter } from "./search-type-filter.js";
import { statusFilterSchema, type StatusFilter } from "./status-filter.js";

export type ListSearchesFilters = {
  /** Returns only searches whose status is one of the listed values. */
  statusFilter?: StatusFilter[];
  /** Returns only searches started at or after this time. */
  startedAfter?: string;
  /** Returns only searches started at or before this time. */
  startedBefore?: string;
  /** Returns only searches whose groupId is one of the listed values. */
  groupIdFilter?: string[];
  /** Returns only searches whose searchType is one of the listed values. */
  searchTypeFilter?: SearchTypeFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSearchesFiltersSchema: Schema<ListSearchesFilters> = s.object<ListSearchesFilters>(
  {
    statusFilter: s.optional(s.array(s.lazy(() => statusFilterSchema))),
    startedAfter: s.optional(s.string()),
    startedBefore: s.optional(s.string()),
    groupIdFilter: s.optional(s.array(s.string())),
    searchTypeFilter: s.optional(s.array(s.lazy(() => searchTypeFilterSchema))),
  },
  { additionalProperties: s.json() },
);
