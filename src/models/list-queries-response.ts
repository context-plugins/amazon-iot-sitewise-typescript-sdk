import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { querySummarySchema, type QuerySummary } from "./query-summary.js";

export type ListQueriesResponse = {
  /** A list of query summaries for the workspace. */
  queries: QuerySummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueriesResponseSchema: Schema<ListQueriesResponse> = s.object<ListQueriesResponse>(
  {
    queries: s.array(s.lazy(() => querySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
