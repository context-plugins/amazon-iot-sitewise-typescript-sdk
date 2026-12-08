import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Classification of the failure. Present when the execution failed. */
export const CodePipelineExecutionStateDetails = {
  ValidationError: "VALIDATION_ERROR",
  InternalFailure: "INTERNAL_FAILURE",
  ExecutionError: "EXECUTION_ERROR",
  TimedOut: "TIMED_OUT",
} as const;
export type CodePipelineExecutionStateDetails =
  | (typeof CodePipelineExecutionStateDetails)[keyof typeof CodePipelineExecutionStateDetails]
  | (string & {});

export const codePipelineExecutionStateDetailsSchema: EnumSchema<CodePipelineExecutionStateDetails> =
  s.enumOf<CodePipelineExecutionStateDetails>(CodePipelineExecutionStateDetails);
