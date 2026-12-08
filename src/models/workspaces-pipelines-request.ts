import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeNodeSchema, type ComputeNode } from "./compute-node.js";

export type WorkspacesPipelinesRequest = {
  /** The name of the pipeline to create. Must be unique within the workspace. */
  pipelineName: string;
  /** A description of the pipeline. */
  description?: string;
  /**
   * Environment variables shared across all compute nodes in the pipeline. Individual compute nodes
   * can override these values with their own environment variables.
   */
  environmentVariables?: Record<string, string>;
  /**
   * The list of compute nodes that form the pipeline DAG. Each compute node references a task and
   * can declare dependencies on other nodes.
   */
  computations: ComputeNode[];
  /**
   * A list of key-value pairs that contain metadata for the pipeline. For more information, see
   * Tagging your AWS IoT SiteWise resources in the AWS IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request that completed successfully using the same client token, the server
   * returns the cached result from the original successful request without performing the operation
   * again.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPipelinesRequestSchema: Schema<WorkspacesPipelinesRequest> =
  s.object<WorkspacesPipelinesRequest>(
    {
      pipelineName: s.string(),
      description: s.optional(s.string()),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      computations: s.array(s.lazy(() => computeNodeSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
