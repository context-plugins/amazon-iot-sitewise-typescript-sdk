import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the failed deletion. */
export const ErrorCodeFailedDataSegmentDeletion = {
  InternalFailure: "INTERNAL_FAILURE",
  ValidationError: "VALIDATION_ERROR",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  LimitExceeded: "LIMIT_EXCEEDED",
  ConflictingOperation: "CONFLICTING_OPERATION",
} as const;
export type ErrorCodeFailedDataSegmentDeletion =
  | (typeof ErrorCodeFailedDataSegmentDeletion)[keyof typeof ErrorCodeFailedDataSegmentDeletion]
  | (string & {});

export const errorCodeFailedDataSegmentDeletionSchema: EnumSchema<ErrorCodeFailedDataSegmentDeletion> =
  s.enumOf<ErrorCodeFailedDataSegmentDeletion>(ErrorCodeFailedDataSegmentDeletion);
