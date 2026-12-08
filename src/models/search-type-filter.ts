import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SearchTypeFilter = {
  Deep: "DEEP",
  Quick: "QUICK",
} as const;
export type SearchTypeFilter = (typeof SearchTypeFilter)[keyof typeof SearchTypeFilter] | (string & {});

export const searchTypeFilterSchema: EnumSchema<SearchTypeFilter> =
  s.enumOf<SearchTypeFilter>(SearchTypeFilter);
