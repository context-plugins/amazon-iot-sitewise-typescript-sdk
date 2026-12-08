import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeNodeSchema, type ComputeNode } from "./compute-node.js";

export type WorkspacesPipelinesRequestUpdatePipeline = {
  /** A new description for the pipeline. */
  description?: string;
  /** Updated environment variables shared across all compute nodes. */
  environmentVariables?: Record<string, string>;
  /** Updated list of compute nodes forming the pipeline DAG. */
  computations?: ComputeNode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPipelinesRequestUpdatePipelineSchema: Schema<WorkspacesPipelinesRequestUpdatePipeline> =
  s.object<WorkspacesPipelinesRequestUpdatePipeline>(
    {
      description: s.optional(s.string()),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      computations: s.optional(s.array(s.lazy(() => computeNodeSchema))),
    },
    { additionalProperties: s.json() },
  );
