import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrichmentJobSummarySchema, type EnrichmentJobSummary } from "./enrichment-job-summary.js";

export type ListEnrichmentJobsResponse = {
  /**
   * Array of job summaries matching the filter criteria, ordered by creation time descending
   * (newest first). Each summary includes key identifiers (jobId, datasetId,
   * propertyAlias/timeSeriesId) and status information without the full job configuration. Use
   * DescribeEnrichmentJob to retrieve complete details.
   */
  jobs: EnrichmentJobSummary[];
  /**
   * Pagination token to retrieve the next page of results. If present, more jobs exist that match
   * the filter criteria. Include this token in a subsequent ListEnrichmentJobs request to retrieve
   * the next page. If absent, you have retrieved all matching jobs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnrichmentJobsResponseSchema: Schema<ListEnrichmentJobsResponse> =
  s.object<ListEnrichmentJobsResponse>(
    {
      jobs: s.array(s.lazy(() => enrichmentJobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
