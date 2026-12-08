import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrichmentJobConfigurationSchema,
  type EnrichmentJobConfiguration,
} from "./enrichment-job-configuration.js";
import {
  statusDescribeEnrichmentJobResponseSchema,
  type StatusDescribeEnrichmentJobResponse,
} from "./status-describe-enrichment-job-response.js";

export type DescribeEnrichmentJobResponse = {
  /** The unique identifier of the enrichment job. */
  jobId: string;
  /**
   * Current status of the enrichment job. Possible values: PENDING: Job is waiting to start
   * processing RUNNING: Job is actively processing video data COMPLETED: Job finished successfully;
   * embeddings available in IoT SiteWise FAILED: Job encountered an error; see failureMessage for
   * details TIMED_OUT: Job exceeded maximum processing time limit CANCELLED: Job was cancelled by
   * user request
   */
  status: StatusDescribeEnrichmentJobResponse;
  /** The name of the IoT SiteWise workspace containing the job. */
  workspaceName: string;
  /**
   * The type of enrichment job, derived from the job configuration. Currently EVENT_DETECTION is
   * the only supported type.
   *
   * @default "EVENT_DETECTION"
   */
  jobType?: "EVENT_DETECTION";
  /** Exactly one member is set. */
  jobConfiguration: EnrichmentJobConfiguration;
  /** Timestamp when the enrichment job was created in ISO 8601 format. */
  createdAt: string;
  /**
   * Timestamp when the job status was last updated in ISO 8601 format. Useful for tracking recent
   * activity.
   */
  updatedAt?: string;
  /**
   * Timestamp when the job completed successfully in ISO 8601 format. Only present if status is
   * COMPLETED.
   */
  completedAt?: string;
  /**
   * Timestamp when the job was cancelled in ISO 8601 format. Only present if status is CANCELLED.
   */
  cancelledAt?: string;
  /**
   * Human-readable error message explaining why the job failed. Only present if status is FAILED.
   * Use this information to diagnose configuration issues, permission problems, or data processing
   * errors.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEnrichmentJobResponseSchema: Schema<DescribeEnrichmentJobResponse> =
  s.object<DescribeEnrichmentJobResponse>(
    {
      jobId: s.string(),
      status: statusDescribeEnrichmentJobResponseSchema,
      workspaceName: s.string(),
      jobType: s.defaulted(s.literal("EVENT_DETECTION"), "EVENT_DETECTION"),
      jobConfiguration: enrichmentJobConfigurationSchema,
      createdAt: s.string(),
      updatedAt: s.optional(s.string()),
      completedAt: s.optional(s.string()),
      cancelledAt: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
