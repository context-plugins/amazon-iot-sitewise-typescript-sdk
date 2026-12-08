import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueriesExecutionRequest = {
  /** The IoT SiteWise query statement. */
  queryStatement: string;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return at one time. Minimum is 1 Maximum is 20000 Default is
   * 20000
   */
  maxResults?: number;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queriesExecutionRequestSchema: Schema<QueriesExecutionRequest> =
  s.object<QueriesExecutionRequest>(
    {
      queryStatement: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
