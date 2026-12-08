import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeSeriesSummarySchema, type TimeSeriesSummary } from "./time-series-summary.js";

export type ListTimeSeriesResponse = {
  /** One or more time series summaries to list. */
  timeSeriesSummaries: TimeSeriesSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** The name of the workspace. */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTimeSeriesResponseSchema: Schema<ListTimeSeriesResponse> = s.object<ListTimeSeriesResponse>(
  {
    timeSeriesSummaries: s.array(s.lazy(() => timeSeriesSummarySchema)),
    nextToken: s.optional(s.string()),
    workspaceName: s.optional(s.string()),
    _keysMap: {
      timeSeriesSummaries: "TimeSeriesSummaries",
    },
  },
  { additionalProperties: s.json() },
);
