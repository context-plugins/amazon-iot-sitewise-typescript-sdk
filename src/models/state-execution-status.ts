import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the computation model. */
export const StateExecutionStatus = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StateExecutionStatus =
  | (typeof StateExecutionStatus)[keyof typeof StateExecutionStatus]
  | (string & {});

export const stateExecutionStatusSchema: EnumSchema<StateExecutionStatus> =
  s.enumOf<StateExecutionStatus>(StateExecutionStatus);
