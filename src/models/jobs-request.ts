import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorReportLocationSchema, type ErrorReportLocation } from "./error-report-location.js";
import { fileSchema, type File } from "./file.js";
import { jobConfigurationSchema, type JobConfiguration } from "./job-configuration.js";

export type JobsRequest = {
  /** The unique name that helps identify the job request. */
  jobName: string;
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
  /**
   * The ID of the session dataset to ingest data into. Specify this field, together with
   * workspaceName, to ingest data into a session dataset in a workspace.
   */
  datasetId?: string;
  /**
   * The name of the workspace that contains the session dataset. Specify this field together with
   * datasetId.
   */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsRequestSchema: Schema<JobsRequest> = s.object<JobsRequest>(
  {
    jobName: s.string(),
    jobRoleArn: s.string(),
    files: s.array(s.lazy(() => fileSchema)),
    errorReportLocation: errorReportLocationSchema,
    jobConfiguration: s.optional(s.lazy(() => jobConfigurationSchema)),
    adaptiveIngestion: s.optional(s.boolean()),
    deleteFilesAfterImport: s.optional(s.boolean()),
    datasetId: s.optional(s.string()),
    workspaceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
