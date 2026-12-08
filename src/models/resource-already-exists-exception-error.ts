import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceAlreadyExistsExceptionError = {
  message: string;
  /** The ID of the resource that already exists. */
  resourceId: string;
  /** The ARN of the resource that already exists. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceAlreadyExistsExceptionErrorSchema: Schema<ResourceAlreadyExistsExceptionError> =
  s.object<ResourceAlreadyExistsExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
