import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesQueriesRequest = {
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * The SQL query to execute against the workspace telemetry, annotations, data segment, and
   * dataset data.
   */
  queryStatement: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesQueriesRequestSchema: Schema<WorkspacesQueriesRequest> =
  s.object<WorkspacesQueriesRequest>(
    {
      clientToken: s.optional(s.string()),
      queryStatement: s.string(),
    },
    { additionalProperties: s.json() },
  );
