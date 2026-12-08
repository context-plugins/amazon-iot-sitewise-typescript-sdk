import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputeNode = {
  /** The unique name for this compute node within the pipeline. */
  computeNodeName: string;
  /** The name of the task to execute for this compute node. */
  taskName: string;
  /**
   * Environment variables specific to this compute node. These override pipeline-level environment
   * variables with the same key.
   */
  environmentVariables?: Record<string, string>;
  /** A list of compute node names that must complete successfully before this node can start. */
  dependsOn?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeNodeSchema: Schema<ComputeNode> = s.object<ComputeNode>(
  {
    computeNodeName: s.string(),
    taskName: s.string(),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    dependsOn: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
