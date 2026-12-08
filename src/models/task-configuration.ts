import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerTaskConfigurationSchema,
  type ContainerTaskConfiguration,
} from "./container-task-configuration.js";

/** Exactly one member is set. */
export type TaskConfiguration = {
  containerTaskConfiguration?: ContainerTaskConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskConfigurationSchema: Schema<TaskConfiguration> = s.object<TaskConfiguration>(
  {
    containerTaskConfiguration: s.optional(s.lazy(() => containerTaskConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
