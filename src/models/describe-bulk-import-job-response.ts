import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorReportLocationSchema, type ErrorReportLocation } from "./error-report-location.js";
import { fileSchema, type File } from "./file.js";
import { jobConfigurationSchema, type JobConfiguration } from "./job-configuration.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type DescribeBulkImportJobResponse = {
  /** The ID of the job. */
  jobId: string;
  /** The unique name that helps identify the job request. */
  jobName: string;
  /**
   * The status of the bulk import job can be one of following values: PENDING – IoT SiteWise is
   * waiting for the current bulk import job to finish. CANCELLED – The bulk import job has been
   * canceled. RUNNING – IoT SiteWise is processing your request to import your data from Amazon S3.
   * COMPLETED – IoT SiteWise successfully completed your request to import data from Amazon S3.
   * FAILED – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use
   * logs saved in the specified error report location in Amazon S3 to troubleshoot issues.
   * COMPLETED_WITH_FAILURES – IoT SiteWise complet
   */
  jobStatus: JobStatus;
  /** The ARN of the IAM role that allows IoT SiteWise to read Amazon S3 data. */
  jobRoleArn: string;
  /**
   * The files in the specified Amazon S3 bucket that contain your data. You can specify up to 100
   * files for each bulk import job. Each file supports the following size limits: Parquet files –
   * Up to 256 MiB. Other file formats – Up to 5 GiB.
   */
  files: File[];
  errorReportLocation: ErrorReportLocation;
  jobConfiguration?: JobConfiguration;
  /** The date the job was created, in Unix epoch TIME. */
  jobCreationDate: Date;
  /** The date the job was last updated, in Unix epoch time. */
  jobLastUpdateDate: Date;
  /**
   * If set to true, ingest new data into IoT SiteWise storage. Measurements with notifications,
   * metrics and transforms are computed. If set to false, historical data is ingested into IoT
   * SiteWise as is.
   */
  adaptiveIngestion?: boolean;
  /**
   * If set to true, your data files is deleted from S3, after ingestion into IoT SiteWise storage.
   */
  deleteFilesAfterImport?: boolean;
  /** The ID of the dataset. */
  datasetId?: string;
  /** The name of the workspace. */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBulkImportJobResponseSchema: Schema<DescribeBulkImportJobResponse> =
  s.object<DescribeBulkImportJobResponse>(
    {
      jobId: s.string(),
      jobName: s.string(),
      jobStatus: jobStatusSchema,
      jobRoleArn: s.string(),
      files: s.array(s.lazy(() => fileSchema)),
      errorReportLocation: errorReportLocationSchema,
      jobConfiguration: s.optional(s.lazy(() => jobConfigurationSchema)),
      jobCreationDate: s.dateTime(),
      jobLastUpdateDate: s.dateTime(),
      adaptiveIngestion: s.optional(s.boolean()),
      deleteFilesAfterImport: s.optional(s.boolean()),
      datasetId: s.optional(s.string()),
      workspaceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
