import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListEnrichmentJobs = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
} as const;
export type StatusListEnrichmentJobs =
  | (typeof StatusListEnrichmentJobs)[keyof typeof StatusListEnrichmentJobs]
  | (string & {});

export const statusListEnrichmentJobsSchema: EnumSchema<StatusListEnrichmentJobs> =
  s.enumOf<StatusListEnrichmentJobs>(StatusListEnrichmentJobs);
