import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";
import { detailedErrorSchema, type DetailedError } from "./detailed-error.js";

export type ErrorDetails = {
  /** The error code. */
  code: Code;
  /** The error message. */
  message: string;
  /** A list of detailed errors. */
  details?: DetailedError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailsSchema: Schema<ErrorDetails> = s.object<ErrorDetails>(
  {
    code: codeSchema,
    message: s.string(),
    details: s.optional(s.array(s.lazy(() => detailedErrorSchema))),
  },
  { additionalProperties: s.json() },
);
