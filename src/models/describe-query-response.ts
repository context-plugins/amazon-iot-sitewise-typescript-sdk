import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryStatisticsSchema, type QueryStatistics } from "./query-statistics.js";
import {
  statusCancelQueryResponseSchema,
  type StatusCancelQueryResponse,
} from "./status-cancel-query-response.js";

export type DescribeQueryResponse = {
  /** The unique identifier for the query execution. */
  queryId: string;
  /** The current query status. */
  status: StatusCancelQueryResponse;
  /** The date and time when the query was submitted, in Unix epoch time. */
  submittedAt: string;
  /**
   * The date and time when the query reached a terminal state, in Unix epoch time. This field is
   * present when the query status is COMPLETED, FAILED, or CANCELED.
   */
  completedAt?: string;
  statistics?: QueryStatistics;
  /** A human-readable error description. This field is present when the query status is FAILED. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueryResponseSchema: Schema<DescribeQueryResponse> = s.object<DescribeQueryResponse>(
  {
    queryId: s.string(),
    status: statusCancelQueryResponseSchema,
    submittedAt: s.string(),
    completedAt: s.optional(s.string()),
    statistics: s.optional(s.lazy(() => queryStatisticsSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
