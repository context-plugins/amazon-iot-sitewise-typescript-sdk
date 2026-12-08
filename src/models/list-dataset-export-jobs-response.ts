import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportJobSummarySchema, type ExportJobSummary } from "./export-job-summary.js";

export type ListDatasetExportJobsResponse = {
  /** A list of dataset export job summaries. */
  jobs: ExportJobSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetExportJobsResponseSchema: Schema<ListDatasetExportJobsResponse> =
  s.object<ListDatasetExportJobsResponse>(
    {
      jobs: s.array(s.lazy(() => exportJobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
