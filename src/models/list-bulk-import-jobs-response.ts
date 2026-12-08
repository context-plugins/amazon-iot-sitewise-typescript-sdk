import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type ListBulkImportJobsResponse = {
  /** One or more job summaries to list. */
  jobSummaries: JobSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBulkImportJobsResponseSchema: Schema<ListBulkImportJobsResponse> =
  s.object<ListBulkImportJobsResponse>(
    {
      jobSummaries: s.array(s.lazy(() => jobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
