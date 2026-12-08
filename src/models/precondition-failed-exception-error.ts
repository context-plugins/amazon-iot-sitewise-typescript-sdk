import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreconditionFailedExceptionError = {
  message: string;
  /** The ID of the resource on which precondition failed with this operation. */
  resourceId: string;
  /** The ARN of the resource on which precondition failed with this operation. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preconditionFailedExceptionErrorSchema: Schema<PreconditionFailedExceptionError> =
  s.object<PreconditionFailedExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
