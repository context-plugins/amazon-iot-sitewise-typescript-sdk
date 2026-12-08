import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";
import { targetResourceSchema, type TargetResource } from "./target-resource.js";

export type ExecutionSummary = {
  /** The ID of the execution. */
  executionId: string;
  /** The type of action exectued. */
  actionType?: string;
  targetResource: TargetResource;
  /** The version of the target resource. */
  targetResourceVersion: string;
  resolveTo?: ResolveTo;
  /** The time the process started. */
  executionStartTime: Date;
  /** The time the process ended. */
  executionEndTime?: Date;
  executionStatus: ExecutionStatus;
  /** The execution entity version associated with the summary. */
  executionEntityVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionSummarySchema: Schema<ExecutionSummary> = s.object<ExecutionSummary>(
  {
    executionId: s.string(),
    actionType: s.optional(s.string()),
    targetResource: targetResourceSchema,
    targetResourceVersion: s.string(),
    resolveTo: s.optional(s.lazy(() => resolveToSchema)),
    executionStartTime: s.dateTime(),
    executionEndTime: s.optional(s.dateTime()),
    executionStatus: executionStatusSchema,
    executionEntityVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
