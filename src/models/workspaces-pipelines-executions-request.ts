import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionEnvironmentVariablesSchema,
  type ExecutionEnvironmentVariables,
} from "./execution-environment-variables.js";
import { mountOverridesSchema, type MountOverrides } from "./mount-overrides.js";

export type WorkspacesPipelinesExecutionsRequest = {
  executionEnvironmentVariableOverrides?: ExecutionEnvironmentVariables;
  executionMountOverrides?: MountOverrides;
  /**
   * Scheduling priority for the execution. Lower values indicate higher priority. Defaults to 2
   * when not specified.
   */
  executionPriority?: number;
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

export const workspacesPipelinesExecutionsRequestSchema: Schema<WorkspacesPipelinesExecutionsRequest> =
  s.object<WorkspacesPipelinesExecutionsRequest>(
    {
      executionEnvironmentVariableOverrides: s.optional(s.lazy(() => executionEnvironmentVariablesSchema)),
      executionMountOverrides: s.optional(s.lazy(() => mountOverridesSchema)),
      executionPriority: s.optional(s.int()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
