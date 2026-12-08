import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeFailedDataSegmentDisassociationSchema,
  type ErrorCodeFailedDataSegmentDisassociation,
} from "./error-code-failed-data-segment-disassociation.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type FailedDataSegmentDisassociation = {
  /** The ID of the source dataset. */
  sourceDatasetId: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** The error code for the failed disassociation. */
  errorCode: ErrorCodeFailedDataSegmentDisassociation;
  /** The error message for the failed disassociation. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDataSegmentDisassociationSchema: Schema<FailedDataSegmentDisassociation> =
  s.object<FailedDataSegmentDisassociation>(
    {
      sourceDatasetId: s.string(),
      timeSeriesId: s.string(),
      startTimestamp: timeInNanosSchema,
      endTimestamp: timeInNanosSchema,
      errorCode: errorCodeFailedDataSegmentDisassociationSchema,
      errorMessage: s.string(),
    },
    { additionalProperties: s.json() },
  );
