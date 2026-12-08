import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterAwsIoTSiteWiseJobsApi = {
  All: "ALL",
  Pending: "PENDING",
  Running: "RUNNING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  CompletedWithFailures: "COMPLETED_WITH_FAILURES",
  Completed: "COMPLETED",
} as const;
export type FilterAwsIoTSiteWiseJobsApi =
  | (typeof FilterAwsIoTSiteWiseJobsApi)[keyof typeof FilterAwsIoTSiteWiseJobsApi]
  | (string & {});

export const filterAwsIoTSiteWiseJobsApiSchema: EnumSchema<FilterAwsIoTSiteWiseJobsApi> =
  s.enumOf<FilterAwsIoTSiteWiseJobsApi>(FilterAwsIoTSiteWiseJobsApi);
