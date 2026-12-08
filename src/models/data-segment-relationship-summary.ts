import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type DataSegmentRelationshipSummary = {
  /** The ID of the curated dataset that references the data segment. */
  targetDatasetId: string;
  /** The ID of the source session dataset that contains the data segment. */
  sourceDatasetId: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSegmentRelationshipSummarySchema: Schema<DataSegmentRelationshipSummary> =
  s.object<DataSegmentRelationshipSummary>(
    {
      targetDatasetId: s.string(),
      sourceDatasetId: s.string(),
      timeSeriesId: s.string(),
      startTimestamp: timeInNanosSchema,
      endTimestamp: timeInNanosSchema,
    },
    { additionalProperties: s.json() },
  );
