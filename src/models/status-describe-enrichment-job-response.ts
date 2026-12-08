import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the enrichment job. Possible values: PENDING: Job is waiting to start
 * processing RUNNING: Job is actively processing video data COMPLETED: Job finished successfully;
 * embeddings available in IoT SiteWise FAILED: Job encountered an error; see failureMessage for
 * details TIMED_OUT: Job exceeded maximum processing time limit CANCELLED: Job was cancelled by
 * user request
 */
export const StatusDescribeEnrichmentJobResponse = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
} as const;
export type StatusDescribeEnrichmentJobResponse =
  | (typeof StatusDescribeEnrichmentJobResponse)[keyof typeof StatusDescribeEnrichmentJobResponse]
  | (string & {});

export const statusDescribeEnrichmentJobResponseSchema: EnumSchema<StatusDescribeEnrichmentJobResponse> =
  s.enumOf<StatusDescribeEnrichmentJobResponse>(StatusDescribeEnrichmentJobResponse);
