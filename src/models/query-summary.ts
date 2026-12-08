import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCancelQueryResponseSchema,
  type StatusCancelQueryResponse,
} from "./status-cancel-query-response.js";

export type QuerySummary = {
  /** The unique identifier for the query execution. */
  queryId: string;
  /** The current query status. */
  status: StatusCancelQueryResponse;
  /** The date and time when the query was submitted, in Unix epoch time. */
  submittedAt: string;
  /** The date and time when the query reached a terminal state, in Unix epoch time. */
  completedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySummarySchema: Schema<QuerySummary> = s.object<QuerySummary>(
  {
    queryId: s.string(),
    status: statusCancelQueryResponseSchema,
    submittedAt: s.string(),
    completedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
