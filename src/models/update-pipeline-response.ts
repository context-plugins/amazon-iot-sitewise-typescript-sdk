import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type UpdatePipelineResponse = {
  /** The new version of the pipeline created by this update. */
  version: string;
  status: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipelineResponseSchema: Schema<UpdatePipelineResponse> = s.object<UpdatePipelineResponse>(
  {
    version: s.string(),
    status: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
