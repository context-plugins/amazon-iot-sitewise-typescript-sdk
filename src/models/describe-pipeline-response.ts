import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeNodeSchema, type ComputeNode } from "./compute-node.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type DescribePipelineResponse = {
  /** A unique name of the pipeline within the workspace. */
  pipelineName: string;
  /** The name of the workspace. */
  workspaceName: string;
  /** The description of the pipeline. */
  description?: string;
  /** The ARN of the pipeline. */
  pipelineArn: string;
  /** The version of the pipeline. */
  version: string;
  /** The environment variables shared across all compute nodes in the pipeline. */
  environmentVariables?: Record<string, string>;
  /** The list of compute nodes that form the pipeline DAG. */
  computations: ComputeNode[];
  status: ResourceStatus;
  /** The time the pipeline was created, in Unix epoch time. */
  createdAt: Date;
  /** The time the pipeline was last updated, in Unix epoch time. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePipelineResponseSchema: Schema<DescribePipelineResponse> =
  s.object<DescribePipelineResponse>(
    {
      pipelineName: s.string(),
      workspaceName: s.string(),
      description: s.optional(s.string()),
      pipelineArn: s.string(),
      version: s.string(),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      computations: s.array(s.lazy(() => computeNodeSchema)),
      status: resourceStatusSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
