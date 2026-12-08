import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the enrichment job after cancellation. This will be CANCELLED, indicating the job
 * was successfully cancelled or was already in CANCELLED state (idempotent behavior).
 */
export const StatusAwsIoTSiteWiseCancelApi = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
} as const;
export type StatusAwsIoTSiteWiseCancelApi =
  | (typeof StatusAwsIoTSiteWiseCancelApi)[keyof typeof StatusAwsIoTSiteWiseCancelApi]
  | (string & {});

export const statusAwsIoTSiteWiseCancelApiSchema: EnumSchema<StatusAwsIoTSiteWiseCancelApi> =
  s.enumOf<StatusAwsIoTSiteWiseCancelApi>(StatusAwsIoTSiteWiseCancelApi);
