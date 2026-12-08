import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the failed disassociation. */
export const ErrorCodeFailedDataSegmentDisassociation = {
  InternalFailure: "INTERNAL_FAILURE",
  ValidationError: "VALIDATION_ERROR",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  LimitExceeded: "LIMIT_EXCEEDED",
  ConflictingOperation: "CONFLICTING_OPERATION",
} as const;
export type ErrorCodeFailedDataSegmentDisassociation =
  | (typeof ErrorCodeFailedDataSegmentDisassociation)[keyof typeof ErrorCodeFailedDataSegmentDisassociation]
  | (string & {});

export const errorCodeFailedDataSegmentDisassociationSchema: EnumSchema<ErrorCodeFailedDataSegmentDisassociation> =
  s.enumOf<ErrorCodeFailedDataSegmentDisassociation>(ErrorCodeFailedDataSegmentDisassociation);
