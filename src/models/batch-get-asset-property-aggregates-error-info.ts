import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsIoTSiteWisePropertiesApiSchema,
  type ErrorCodeAwsIoTSiteWisePropertiesApi,
} from "./error-code-aws-io-tsite-wise-properties-api.js";

export type BatchGetAssetPropertyAggregatesErrorInfo = {
  /** The error code. */
  errorCode: ErrorCodeAwsIoTSiteWisePropertiesApi;
  /** The date the error occurred, in Unix epoch time. */
  errorTimestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesErrorInfoSchema: Schema<BatchGetAssetPropertyAggregatesErrorInfo> =
  s.object<BatchGetAssetPropertyAggregatesErrorInfo>(
    {
      errorCode: errorCodeAwsIoTSiteWisePropertiesApiSchema,
      errorTimestamp: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
