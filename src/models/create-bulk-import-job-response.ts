import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type CreateBulkImportJobResponse = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBulkImportJobResponseSchema: Schema<CreateBulkImportJobResponse> =
  s.object<CreateBulkImportJobResponse>(
    {
      jobId: s.string(),
      jobName: s.string(),
      jobStatus: jobStatusSchema,
    },
    { additionalProperties: s.json() },
  );
