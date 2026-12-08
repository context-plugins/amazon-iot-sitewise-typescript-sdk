import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeFailedDataSegmentDeletionSchema,
  type ErrorCodeFailedDataSegmentDeletion,
} from "./error-code-failed-data-segment-deletion.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type FailedDataSegmentDeletion = {
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** The error code for the failed deletion. */
  errorCode: ErrorCodeFailedDataSegmentDeletion;
  /** The error message for the failed deletion. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDataSegmentDeletionSchema: Schema<FailedDataSegmentDeletion> =
  s.object<FailedDataSegmentDeletion>(
    {
      timeSeriesId: s.string(),
      startTimestamp: timeInNanosSchema,
      endTimestamp: timeInNanosSchema,
      errorCode: errorCodeFailedDataSegmentDeletionSchema,
      errorMessage: s.string(),
    },
    { additionalProperties: s.json() },
  );
