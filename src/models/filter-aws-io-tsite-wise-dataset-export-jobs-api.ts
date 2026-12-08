import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterAwsIoTSiteWiseDatasetExportJobsApi = {
  All: "ALL",
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
} as const;
export type FilterAwsIoTSiteWiseDatasetExportJobsApi =
  | (typeof FilterAwsIoTSiteWiseDatasetExportJobsApi)[keyof typeof FilterAwsIoTSiteWiseDatasetExportJobsApi]
  | (string & {});

export const filterAwsIoTSiteWiseDatasetExportJobsApiSchema: EnumSchema<FilterAwsIoTSiteWiseDatasetExportJobsApi> =
  s.enumOf<FilterAwsIoTSiteWiseDatasetExportJobsApi>(FilterAwsIoTSiteWiseDatasetExportJobsApi);
