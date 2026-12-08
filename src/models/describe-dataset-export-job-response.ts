import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportErrorReportLocationSchema,
  type ExportErrorReportLocation,
} from "./export-error-report-location.js";
import { processingInputSchema, type ProcessingInput } from "./processing-input.js";
import {
  statusAwsIoTSiteWiseDatasetExportJobsApiSchema,
  type StatusAwsIoTSiteWiseDatasetExportJobsApi,
} from "./status-aws-io-tsite-wise-dataset-export-jobs-api.js";

export type DescribeDatasetExportJobResponse = {
  /** The unique identifier for the dataset export job. */
  jobId: string;
  /** The name of the workspace that contains the dataset export job. */
  workspaceName: string;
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
  errorReportLocation: ExportErrorReportLocation;
  /** Exactly one member is set. */
  input: ProcessingInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDatasetExportJobResponseSchema: Schema<DescribeDatasetExportJobResponse> =
  s.object<DescribeDatasetExportJobResponse>(
    {
      jobId: s.string(),
      workspaceName: s.string(),
      jobName: s.optional(s.string()),
      status: statusAwsIoTSiteWiseDatasetExportJobsApiSchema,
      startedAt: s.string(),
      completedAt: s.optional(s.string()),
      destinationS3Uri: s.string(),
      errorReportLocation: exportErrorReportLocationSchema,
      input: processingInputSchema,
    },
    { additionalProperties: s.json() },
  );
