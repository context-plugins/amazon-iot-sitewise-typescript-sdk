import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type DisassociateDataSegmentEntry = {
  /** The ID of the source dataset that contains the data segment. */
  sourceDatasetId: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateDataSegmentEntrySchema: Schema<DisassociateDataSegmentEntry> =
  s.object<DisassociateDataSegmentEntry>(
    {
      sourceDatasetId: s.string(),
      timeSeriesId: s.string(),
      startTimestamp: timeInNanosSchema,
      endTimestamp: timeInNanosSchema,
    },
    { additionalProperties: s.json() },
  );
