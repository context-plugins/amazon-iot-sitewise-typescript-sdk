import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The search strategy to use. Defaults to QUICK when omitted. */
export const SearchTypeWorkspacesSearchesRequest = {
  Deep: "DEEP",
  Quick: "QUICK",
} as const;
export type SearchTypeWorkspacesSearchesRequest =
  | (typeof SearchTypeWorkspacesSearchesRequest)[keyof typeof SearchTypeWorkspacesSearchesRequest]
  | (string & {});

export const searchTypeWorkspacesSearchesRequestSchema: EnumSchema<SearchTypeWorkspacesSearchesRequest> =
  s.enumOf<SearchTypeWorkspacesSearchesRequest>(SearchTypeWorkspacesSearchesRequest);
