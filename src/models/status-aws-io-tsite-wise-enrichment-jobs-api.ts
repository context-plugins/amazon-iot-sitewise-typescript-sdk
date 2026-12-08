import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Initial status of the enrichment job, typically PENDING. The job will transition to RUNNING when
 * processing begins, then to a terminal state (COMPLETED, FAILED, TIMED_OUT, or CANCELLED). Use
 * DescribeEnrichmentJob to track status changes.
 */
export const StatusAwsIoTSiteWiseEnrichmentJobsApi = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
} as const;
export type StatusAwsIoTSiteWiseEnrichmentJobsApi =
  | (typeof StatusAwsIoTSiteWiseEnrichmentJobsApi)[keyof typeof StatusAwsIoTSiteWiseEnrichmentJobsApi]
  | (string & {});

export const statusAwsIoTSiteWiseEnrichmentJobsApiSchema: EnumSchema<StatusAwsIoTSiteWiseEnrichmentJobsApi> =
  s.enumOf<StatusAwsIoTSiteWiseEnrichmentJobsApi>(StatusAwsIoTSiteWiseEnrichmentJobsApi);
