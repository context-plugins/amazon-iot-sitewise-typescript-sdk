import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeNodeExecutionStatusSchema,
  type ComputeNodeExecutionStatus,
} from "./compute-node-execution-status.js";
import { mountSchema, type Mount } from "./mount.js";

export type ComputeNodeExecutionDetails = {
  /** The name of the compute node. */
  computeNodeName: string;
  /** The name of the task executed for this compute node. */
  taskName: string;
  /** The ARN of the task. */
  taskArn: string;
  /** The task version that executed for this compute node. */
  taskVersion: string;
  /** A list of compute node names that this node depends on. */
  dependsOn: string[];
  status: ComputeNodeExecutionStatus;
  /** The time the compute node execution started, in Unix epoch time. */
  startTime?: Date;
  /** The time the compute node execution completed, in Unix epoch time. */
  endTime?: Date;
  /** The fully resolved environment variables used for this compute node execution. */
  executionEnvironmentVariables?: Record<string, string>;
  /**
   * The fully resolved mounts used for this compute node execution, after merging task-defined
   * mounts with any execution-level mount overrides. Each mount attaches an external data source to
   * the container filesystem at a relative path under the service-owned mount root.
   */
  executionMounts?: Mount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeNodeExecutionDetailsSchema: Schema<ComputeNodeExecutionDetails> =
  s.object<ComputeNodeExecutionDetails>(
    {
      computeNodeName: s.string(),
      taskName: s.string(),
      taskArn: s.string(),
      taskVersion: s.string(),
      dependsOn: s.array(s.string()),
      status: computeNodeExecutionStatusSchema,
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      executionEnvironmentVariables: s.optional(s.record(s.string(), s.string())),
      executionMounts: s.optional(s.array(s.lazy(() => mountSchema))),
    },
    { additionalProperties: s.json() },
  );
