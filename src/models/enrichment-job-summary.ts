import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnrichmentJobSummarySchema,
  type StatusEnrichmentJobSummary,
} from "./status-enrichment-job-summary.js";

export type EnrichmentJobSummary = {
  /** Unique identifier for the enrichment job. */
  jobId: string;
  /**
   * Current status of the job: PENDING, RUNNING, COMPLETED, FAILED, TIMED_OUT, or CANCELLED. Use
   * this to quickly identify active jobs or jobs requiring attention.
   */
  status: StatusEnrichmentJobSummary;
  /** The name of the IoT SiteWise workspace containing this job. */
  workspaceName: string;
  /**
   * The type of enrichment job. Currently EVENT_DETECTION is the only supported type.
   *
   * @default "EVENT_DETECTION"
   */
  jobType?: "EVENT_DETECTION";
  /**
   * The dataset being enriched. Useful for filtering and identifying jobs without fetching the full
   * configuration. This allows you to quickly find all jobs related to a specific dataset.
   */
  datasetId: string;
  /**
   * The property alias (human-readable sensor name) of the time series being enriched. Present when
   * the job was created using a propertyAlias. Use this to identify which sensor the job analyzes.
   */
  propertyAlias?: string;
  /**
   * The system identifier of the time series being enriched. Present when the job was created using
   * a timeSeriesId. Use this to identify which time series the job analyzes.
   */
  timeSeriesId?: string;
  /** Timestamp when the job was created in ISO 8601 format. */
  createdAt: string;
  /**
   * Timestamp of the last job status change in ISO 8601 format. Use this to track recent activity
   * and identify stale jobs. For active jobs, this shows the last time the job transitioned to a
   * new status.
   */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentJobSummarySchema: Schema<EnrichmentJobSummary> = s.object<EnrichmentJobSummary>(
  {
    jobId: s.string(),
    status: statusEnrichmentJobSummarySchema,
    workspaceName: s.string(),
    jobType: s.defaulted(s.literal("EVENT_DETECTION"), "EVENT_DETECTION"),
    datasetId: s.string(),
    propertyAlias: s.optional(s.string()),
    timeSeriesId: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
