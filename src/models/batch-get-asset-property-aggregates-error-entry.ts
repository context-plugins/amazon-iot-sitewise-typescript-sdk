import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsIoTSiteWisePropertiesApiSchema,
  type ErrorCodeAwsIoTSiteWisePropertiesApi,
} from "./error-code-aws-io-tsite-wise-properties-api.js";

export type BatchGetAssetPropertyAggregatesErrorEntry = {
  /** The error code. */
  errorCode: ErrorCodeAwsIoTSiteWisePropertiesApi;
  /** The associated error message. */
  errorMessage: string;
  /** The ID of the entry. */
  entryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesErrorEntrySchema: Schema<BatchGetAssetPropertyAggregatesErrorEntry> =
  s.object<BatchGetAssetPropertyAggregatesErrorEntry>(
    {
      errorCode: errorCodeAwsIoTSiteWisePropertiesApiSchema,
      errorMessage: s.string(),
      entryId: s.string(),
    },
    { additionalProperties: s.json() },
  );
