import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskConfigurationSchema, type TaskConfiguration } from "./task-configuration.js";

export type WorkspacesTasksRequestUpdateTask = {
  /** A new description for the task. */
  description?: string;
  /** Exactly one member is set. */
  taskConfiguration?: TaskConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesTasksRequestUpdateTaskSchema: Schema<WorkspacesTasksRequestUpdateTask> =
  s.object<WorkspacesTasksRequestUpdateTask>(
    {
      description: s.optional(s.string()),
      taskConfiguration: s.optional(s.lazy(() => taskConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
