import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const ErrorCodeBatchPutAssetPropertyError = {
  ResourceNotFoundException: "ResourceNotFoundException",
  InvalidRequestException: "InvalidRequestException",
  InternalFailureException: "InternalFailureException",
  ServiceUnavailableException: "ServiceUnavailableException",
  ThrottlingException: "ThrottlingException",
  LimitExceededException: "LimitExceededException",
  ConflictingOperationException: "ConflictingOperationException",
  TimestampOutOfRangeException: "TimestampOutOfRangeException",
  AccessDeniedException: "AccessDeniedException",
} as const;
export type ErrorCodeBatchPutAssetPropertyError =
  | (typeof ErrorCodeBatchPutAssetPropertyError)[keyof typeof ErrorCodeBatchPutAssetPropertyError]
  | (string & {});

export const errorCodeBatchPutAssetPropertyErrorSchema: EnumSchema<ErrorCodeBatchPutAssetPropertyError> =
  s.enumOf<ErrorCodeBatchPutAssetPropertyError>(ErrorCodeBatchPutAssetPropertyError);
