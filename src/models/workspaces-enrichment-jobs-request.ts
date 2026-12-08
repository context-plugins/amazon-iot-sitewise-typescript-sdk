import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrichmentJobConfigurationSchema,
  type EnrichmentJobConfiguration,
} from "./enrichment-job-configuration.js";

export type WorkspacesEnrichmentJobsRequest = {
  /** Exactly one member is set. */
  jobConfiguration: EnrichmentJobConfiguration;
  /**
   * Optional unique token that makes the operation idempotent. If you submit the same request with
   * the same token within the idempotency window, the service returns the original job without
   * creating a duplicate. Use a UUID or timestamp-based token for each unique request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEnrichmentJobsRequestSchema: Schema<WorkspacesEnrichmentJobsRequest> =
  s.object<WorkspacesEnrichmentJobsRequest>(
    {
      jobConfiguration: enrichmentJobConfigurationSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
