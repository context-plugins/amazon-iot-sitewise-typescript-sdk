import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type CreateTaskResponse = {
  /** The name of the created task. */
  taskName: string;
  /** The ARN of the created task. */
  taskArn: string;
  /** The version of the newly created task. */
  version: string;
  status: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTaskResponseSchema: Schema<CreateTaskResponse> = s.object<CreateTaskResponse>(
  {
    taskName: s.string(),
    taskArn: s.string(),
    version: s.string(),
    status: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
