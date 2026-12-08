import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The search strategy used for the search. */
export const SearchType = {
  Deep: "DEEP",
  Quick: "QUICK",
} as const;
export type SearchType = (typeof SearchType)[keyof typeof SearchType] | (string & {});

export const searchTypeSchema: EnumSchema<SearchType> = s.enumOf<SearchType>(SearchType);
