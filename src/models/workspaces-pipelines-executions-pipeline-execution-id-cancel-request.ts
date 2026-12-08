import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest = {
  /** A message describing why the pipeline execution is being cancelled. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPipelinesExecutionsPipelineExecutionIdCancelRequestSchema: Schema<WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest> =
  s.object<WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest>(
    {
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
