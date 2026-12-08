import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeDetailedPipelineError = {
  ValidationError: "VALIDATION_ERROR",
  InternalFailure: "INTERNAL_FAILURE",
  ExecutionError: "EXECUTION_ERROR",
  TimedOut: "TIMED_OUT",
} as const;
export type CodeDetailedPipelineError =
  | (typeof CodeDetailedPipelineError)[keyof typeof CodeDetailedPipelineError]
  | (string & {});

export const codeDetailedPipelineErrorSchema: EnumSchema<CodeDetailedPipelineError> =
  s.enumOf<CodeDetailedPipelineError>(CodeDetailedPipelineError);
