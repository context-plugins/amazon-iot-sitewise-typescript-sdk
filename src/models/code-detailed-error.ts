import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeDetailedError = {
  IncompatibleComputeLocation: "INCOMPATIBLE_COMPUTE_LOCATION",
  IncompatibleForwardingConfiguration: "INCOMPATIBLE_FORWARDING_CONFIGURATION",
} as const;
export type CodeDetailedError = (typeof CodeDetailedError)[keyof typeof CodeDetailedError] | (string & {});

export const codeDetailedErrorSchema: EnumSchema<CodeDetailedError> =
  s.enumOf<CodeDetailedError>(CodeDetailedError);
