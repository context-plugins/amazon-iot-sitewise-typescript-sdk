import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskConfigurationSchema, type TaskConfiguration } from "./task-configuration.js";

export type WorkspacesTasksRequest = {
  /** The name of the task to create. Must be unique within the workspace. */
  taskName: string;
  /** A description of the task. */
  description?: string;
  /** Exactly one member is set. */
  taskConfiguration: TaskConfiguration;
  /**
   * A list of key-value pairs that contain metadata for the task. For more information, see Tagging
   * your AWS IoT SiteWise resources in the AWS IoT SiteWise User Guide.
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

export const workspacesTasksRequestSchema: Schema<WorkspacesTasksRequest> = s.object<WorkspacesTasksRequest>(
  {
    taskName: s.string(),
    description: s.optional(s.string()),
    taskConfiguration: taskConfigurationSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
