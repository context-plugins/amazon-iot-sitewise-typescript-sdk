import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type CreatePipelineResponse = {
  /** The name of the created pipeline. */
  pipelineName: string;
  /** The ARN of the created pipeline. */
  pipelineArn: string;
  /** The version of the newly created pipeline. */
  version: string;
  status: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineResponseSchema: Schema<CreatePipelineResponse> = s.object<CreatePipelineResponse>(
  {
    pipelineName: s.string(),
    pipelineArn: s.string(),
    version: s.string(),
    status: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
