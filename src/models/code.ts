import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const Code = {
  ValidationError: "VALIDATION_ERROR",
  InternalFailure: "INTERNAL_FAILURE",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
