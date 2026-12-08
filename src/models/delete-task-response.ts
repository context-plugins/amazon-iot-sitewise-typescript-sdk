import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type DeleteTaskResponse = {
  status: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaskResponseSchema: Schema<DeleteTaskResponse> = s.object<DeleteTaskResponse>(
  {
    status: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
