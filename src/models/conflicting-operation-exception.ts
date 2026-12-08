import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictingOperationException = {
  message: string;
  /** The ID of the resource that conflicts with this operation. */
  resourceId: string;
  /** The ARN of the resource that conflicts with this operation. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictingOperationExceptionSchema: Schema<ConflictingOperationException> =
  s.object<ConflictingOperationException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
