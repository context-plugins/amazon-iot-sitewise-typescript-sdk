import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of the compute node execution. */
export const StateAwsIoTSiteWiseExecutionsApi = {
  NotStarted: "NOT_STARTED",
  Queued: "QUEUED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWiseExecutionsApi =
  | (typeof StateAwsIoTSiteWiseExecutionsApi)[keyof typeof StateAwsIoTSiteWiseExecutionsApi]
  | (string & {});

export const stateAwsIoTSiteWiseExecutionsApiSchema: EnumSchema<StateAwsIoTSiteWiseExecutionsApi> =
  s.enumOf<StateAwsIoTSiteWiseExecutionsApi>(StateAwsIoTSiteWiseExecutionsApi);
