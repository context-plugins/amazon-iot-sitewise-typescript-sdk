import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the search. */
export const StatusAwsIoTSiteWiseSearchesApi = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusAwsIoTSiteWiseSearchesApi =
  | (typeof StatusAwsIoTSiteWiseSearchesApi)[keyof typeof StatusAwsIoTSiteWiseSearchesApi]
  | (string & {});

export const statusAwsIoTSiteWiseSearchesApiSchema: EnumSchema<StatusAwsIoTSiteWiseSearchesApi> =
  s.enumOf<StatusAwsIoTSiteWiseSearchesApi>(StatusAwsIoTSiteWiseSearchesApi);
