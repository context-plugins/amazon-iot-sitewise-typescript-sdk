import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the dataset export job. */
export const StatusAwsIoTSiteWiseDatasetExportJobsApi = {
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
} as const;
export type StatusAwsIoTSiteWiseDatasetExportJobsApi =
  | (typeof StatusAwsIoTSiteWiseDatasetExportJobsApi)[keyof typeof StatusAwsIoTSiteWiseDatasetExportJobsApi]
  | (string & {});

export const statusAwsIoTSiteWiseDatasetExportJobsApiSchema: EnumSchema<StatusAwsIoTSiteWiseDatasetExportJobsApi> =
  s.enumOf<StatusAwsIoTSiteWiseDatasetExportJobsApi>(StatusAwsIoTSiteWiseDatasetExportJobsApi);
