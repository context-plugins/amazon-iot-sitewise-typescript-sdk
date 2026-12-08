import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type FailedDataSegmentAssociation = {
  /** The ID of the source dataset. */
  sourceDatasetId: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** The error code for the failed association. */
  errorCode: ErrorCode;
  /** The error message for the failed association. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDataSegmentAssociationSchema: Schema<FailedDataSegmentAssociation> =
  s.object<FailedDataSegmentAssociation>(
    {
      sourceDatasetId: s.string(),
      timeSeriesId: s.string(),
      startTimestamp: timeInNanosSchema,
      endTimestamp: timeInNanosSchema,
      errorCode: errorCodeSchema,
      errorMessage: s.string(),
    },
    { additionalProperties: s.json() },
  );
