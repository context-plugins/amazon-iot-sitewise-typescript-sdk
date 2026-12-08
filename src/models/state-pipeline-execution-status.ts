import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of the pipeline execution. */
export const StatePipelineExecutionStatus = {
  NotStarted: "NOT_STARTED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
} as const;
export type StatePipelineExecutionStatus =
  | (typeof StatePipelineExecutionStatus)[keyof typeof StatePipelineExecutionStatus]
  | (string & {});

export const statePipelineExecutionStatusSchema: EnumSchema<StatePipelineExecutionStatus> =
  s.enumOf<StatePipelineExecutionStatus>(StatePipelineExecutionStatus);
