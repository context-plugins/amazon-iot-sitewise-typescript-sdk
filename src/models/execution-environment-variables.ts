import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecutionEnvironmentVariables = {
  /** Global environment variables that apply to all compute nodes in the pipeline execution. */
  global?: Record<string, string>;
  /**
   * Per-compute-node environment variable overrides. Each entry maps a compute node name to its
   * environment variable overrides.
   */
  computeNodes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionEnvironmentVariablesSchema: Schema<ExecutionEnvironmentVariables> =
  s.object<ExecutionEnvironmentVariables>(
    {
      global: s.optional(s.record(s.string(), s.string())),
      computeNodes: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
