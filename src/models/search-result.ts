import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type SearchResult = {
  /** The identifier of the search that produced this result. */
  searchId: string;
  /** The name of the workspace the search ran against. */
  workspaceName: string;
  /** The identifier of the dataset that contains the matching data. */
  datasetId: string;
  /** The identifier of the time series that contains the matching data. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  topTimestamp: TimeInNanos;
  /** The relevance score of this result. Higher scores indicate a stronger match. */
  score: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultSchema: Schema<SearchResult> = s.object<SearchResult>(
  {
    searchId: s.string(),
    workspaceName: s.string(),
    datasetId: s.string(),
    timeSeriesId: s.string(),
    startTimestamp: timeInNanosSchema,
    endTimestamp: timeInNanosSchema,
    topTimestamp: timeInNanosSchema,
    score: s.float64(),
  },
  { additionalProperties: s.json() },
);
