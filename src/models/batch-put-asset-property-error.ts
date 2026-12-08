import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchPutAssetPropertyErrorSchema,
  type ErrorCodeBatchPutAssetPropertyError,
} from "./error-code-batch-put-asset-property-error.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type BatchPutAssetPropertyError = {
  /** The error code. */
  errorCode: ErrorCodeBatchPutAssetPropertyError;
  /** The associated error message. */
  errorMessage: string;
  /** A list of timestamps for each error, if any. */
  timestamps: TimeInNanos[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutAssetPropertyErrorSchema: Schema<BatchPutAssetPropertyError> =
  s.object<BatchPutAssetPropertyError>(
    {
      errorCode: errorCodeBatchPutAssetPropertyErrorSchema,
      errorMessage: s.string(),
      timestamps: s.array(s.lazy(() => timeInNanosSchema)),
    },
    { additionalProperties: s.json() },
  );
