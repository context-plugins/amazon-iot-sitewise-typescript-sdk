import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the job: PENDING, RUNNING, COMPLETED, FAILED, TIMED_OUT, or CANCELLED. Use this
 * to quickly identify active jobs or jobs requiring attention.
 */
export const StatusEnrichmentJobSummary = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
} as const;
export type StatusEnrichmentJobSummary =
  | (typeof StatusEnrichmentJobSummary)[keyof typeof StatusEnrichmentJobSummary]
  | (string & {});

export const statusEnrichmentJobSummarySchema: EnumSchema<StatusEnrichmentJobSummary> =
  s.enumOf<StatusEnrichmentJobSummary>(StatusEnrichmentJobSummary);
