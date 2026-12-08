import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSiteWiseDatasetExportJobsApiSchema,
  type StatusAwsIoTSiteWiseDatasetExportJobsApi,
} from "./status-aws-io-tsite-wise-dataset-export-jobs-api.js";

export type ExportJobSummary = {
  /** The unique identifier for the dataset export job. */
  jobId: string;
  /** The name of the dataset export job. */
  jobName?: string;
  /** The current status of the dataset export job. */
  status: StatusAwsIoTSiteWiseDatasetExportJobsApi;
  /** The timestamp when the job started processing. */
  startedAt: string;
  /** The timestamp when the job completed, or null if the job is still running. */
  completedAt?: string;
  /** The S3 URI where output clips are written. */
  destinationS3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobSummarySchema: Schema<ExportJobSummary> = s.object<ExportJobSummary>(
  {
    jobId: s.string(),
    jobName: s.optional(s.string()),
    status: statusAwsIoTSiteWiseDatasetExportJobsApiSchema,
    startedAt: s.string(),
    completedAt: s.optional(s.string()),
    destinationS3Uri: s.string(),
  },
  { additionalProperties: s.json() },
);
