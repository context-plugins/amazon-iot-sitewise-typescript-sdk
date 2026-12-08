import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";
import { taskConfigurationSchema, type TaskConfiguration } from "./task-configuration.js";

export type DescribeTaskResponse = {
  /** The name of the workspace. */
  workspaceName: string;
  /** The name of the task. */
  taskName: string;
  /** The description of the task. */
  description?: string;
  /** The ARN of the task. */
  taskArn: string;
  /** The version of the task. */
  version: string;
  /** Exactly one member is set. */
  taskConfiguration: TaskConfiguration;
  status: ResourceStatus;
  /** The time the task was created, in Unix epoch time. */
  createdAt: Date;
  /** The time the task was last updated, in Unix epoch time. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTaskResponseSchema: Schema<DescribeTaskResponse> = s.object<DescribeTaskResponse>(
  {
    workspaceName: s.string(),
    taskName: s.string(),
    description: s.optional(s.string()),
    taskArn: s.string(),
    version: s.string(),
    taskConfiguration: taskConfigurationSchema,
    status: resourceStatusSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
