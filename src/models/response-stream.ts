import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "./conflicting-operation-exception.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "./internal-failure-exception.js";
import { invalidRequestExceptionSchema, type InvalidRequestException } from "./invalid-request-exception.js";
import { invocationOutputSchema, type InvocationOutput } from "./invocation-output.js";
import { limitExceededExceptionSchema, type LimitExceededException } from "./limit-exceeded-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { traceSchema, type Trace } from "./trace.js";

/** Exactly one member is set. */
export type ResponseStream = {
  trace?: Trace;
  output?: InvocationOutput;
  accessDeniedException?: AccessDeniedException;
  conflictingOperationException?: ConflictingOperationException;
  internalFailureException?: InternalFailureException;
  invalidRequestException?: InvalidRequestException;
  limitExceededException?: LimitExceededException;
  resourceNotFoundException?: ResourceNotFoundException;
  throttlingException?: ThrottlingException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseStreamSchema: Schema<ResponseStream> = s.object<ResponseStream>(
  {
    trace: s.optional(s.lazy(() => traceSchema)),
    output: s.optional(s.lazy(() => invocationOutputSchema)),
    accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
    conflictingOperationException: s.optional(s.lazy(() => conflictingOperationExceptionSchema)),
    internalFailureException: s.optional(s.lazy(() => internalFailureExceptionSchema)),
    invalidRequestException: s.optional(s.lazy(() => invalidRequestExceptionSchema)),
    limitExceededException: s.optional(s.lazy(() => limitExceededExceptionSchema)),
    resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
    throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
  },
  { additionalProperties: s.json() },
);
