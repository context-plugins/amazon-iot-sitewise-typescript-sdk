import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSiteWiseEnrichmentJobsApiSchema,
  type StatusAwsIoTSiteWiseEnrichmentJobsApi,
} from "./status-aws-io-tsite-wise-enrichment-jobs-api.js";

export type CreateEnrichmentJobResponse = {
  /**
   * Unique identifier for the enrichment job. Use this ID with DescribeEnrichmentJob to monitor
   * progress or with CancelEnrichmentJob to cancel the job.
   */
  jobId: string;
  /**
   * Initial status of the enrichment job, typically PENDING. The job will transition to RUNNING
   * when processing begins, then to a terminal state (COMPLETED, FAILED, TIMED_OUT, or CANCELLED).
   * Use DescribeEnrichmentJob to track status changes.
   */
  status: StatusAwsIoTSiteWiseEnrichmentJobsApi;
  /** Timestamp when the enrichment job was created in ISO 8601 format. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnrichmentJobResponseSchema: Schema<CreateEnrichmentJobResponse> =
  s.object<CreateEnrichmentJobResponse>(
    {
      jobId: s.string(),
      status: statusAwsIoTSiteWiseEnrichmentJobsApiSchema,
      createdAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
