import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the bulk import job can be one of following values: PENDING – IoT SiteWise is
 * waiting for the current bulk import job to finish. CANCELLED – The bulk import job has been
 * canceled. RUNNING – IoT SiteWise is processing your request to import your data from Amazon S3.
 * COMPLETED – IoT SiteWise successfully completed your request to import data from Amazon S3.
 * FAILED – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use
 * logs saved in the specified error report location in Amazon S3 to troubleshoot issues.
 * COMPLETED_WITH_FAILURES – IoT SiteWise complet
 */
export const StatusAwsIoTSiteWiseJobsApi = {
  Pending: "PENDING",
  Cancelled: "CANCELLED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  CompletedWithFailures: "COMPLETED_WITH_FAILURES",
} as const;
export type StatusAwsIoTSiteWiseJobsApi =
  | (typeof StatusAwsIoTSiteWiseJobsApi)[keyof typeof StatusAwsIoTSiteWiseJobsApi]
  | (string & {});

export const statusAwsIoTSiteWiseJobsApiSchema: EnumSchema<StatusAwsIoTSiteWiseJobsApi> =
  s.enumOf<StatusAwsIoTSiteWiseJobsApi>(StatusAwsIoTSiteWiseJobsApi);
