import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListPipelineExecutions = {
  NotStarted: "NOT_STARTED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
} as const;
export type StateListPipelineExecutions =
  | (typeof StateListPipelineExecutions)[keyof typeof StateListPipelineExecutions]
  | (string & {});

export const stateListPipelineExecutionsSchema: EnumSchema<StateListPipelineExecutions> =
  s.enumOf<StateListPipelineExecutions>(StateListPipelineExecutions);
