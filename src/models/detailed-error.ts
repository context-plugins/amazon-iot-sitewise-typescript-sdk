import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeDetailedErrorSchema, type CodeDetailedError } from "./code-detailed-error.js";

export type DetailedError = {
  /** The error code. */
  code: CodeDetailedError;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailedErrorSchema: Schema<DetailedError> = s.object<DetailedError>(
  {
    code: codeDetailedErrorSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
