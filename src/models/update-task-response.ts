import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type UpdateTaskResponse = {
  /** The new version of the task created by this update. */
  version: string;
  status: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTaskResponseSchema: Schema<UpdateTaskResponse> = s.object<UpdateTaskResponse>(
  {
    version: s.string(),
    status: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
