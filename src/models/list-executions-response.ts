import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionSummarySchema, type ExecutionSummary } from "./execution-summary.js";

export type ListExecutionsResponse = {
  /** Contains the list of execution summaries of the computation models. */
  executionSummaries: ExecutionSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExecutionsResponseSchema: Schema<ListExecutionsResponse> = s.object<ListExecutionsResponse>(
  {
    executionSummaries: s.array(s.lazy(() => executionSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
