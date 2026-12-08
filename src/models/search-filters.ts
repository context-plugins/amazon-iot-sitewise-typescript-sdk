import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeIntervalSchema, type TimeInterval } from "./time-interval.js";

export type SearchFilters = {
  /** Restricts the search to these time series. */
  timeSeriesIds?: string[];
  /** Restricts the search to these datasets. */
  datasetIds?: string[];
  /** Restricts the search to these time intervals. */
  timeIntervals?: TimeInterval[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchFiltersSchema: Schema<SearchFilters> = s.object<SearchFilters>(
  {
    timeSeriesIds: s.optional(s.array(s.string())),
    datasetIds: s.optional(s.array(s.string())),
    timeIntervals: s.optional(s.array(s.lazy(() => timeIntervalSchema))),
  },
  { additionalProperties: s.json() },
);
