import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ConfigurationErrorDetails = {
  /** The error code. */
  code: Code;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationErrorDetailsSchema: Schema<ConfigurationErrorDetails> =
  s.object<ConfigurationErrorDetails>(
    {
      code: codeSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
