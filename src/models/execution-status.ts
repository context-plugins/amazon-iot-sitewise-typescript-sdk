import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateExecutionStatusSchema, type StateExecutionStatus } from "./state-execution-status.js";

export type ExecutionStatus = {
  /** The current state of the computation model. */
  state: StateExecutionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionStatusSchema: Schema<ExecutionStatus> = s.object<ExecutionStatus>(
  {
    state: stateExecutionStatusSchema,
  },
  { additionalProperties: s.json() },
);
