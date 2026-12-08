import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the failed association. */
export const ErrorCode = {
  InternalFailure: "INTERNAL_FAILURE",
  ValidationError: "VALIDATION_ERROR",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  LimitExceeded: "LIMIT_EXCEEDED",
  ConflictingOperation: "CONFLICTING_OPERATION",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
