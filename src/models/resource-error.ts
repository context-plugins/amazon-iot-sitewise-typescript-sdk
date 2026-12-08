import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ResourceError = {
  /** The error code. */
  code?: Code;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceErrorSchema: Schema<ResourceError> = s.object<ResourceError>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
