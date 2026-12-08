import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current execution state of the pipeline. Can only be CANCELLING or CANCELLED. */
export const StateAwsIoTSiteWiseCancelApi = {
  NotStarted: "NOT_STARTED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
} as const;
export type StateAwsIoTSiteWiseCancelApi =
  | (typeof StateAwsIoTSiteWiseCancelApi)[keyof typeof StateAwsIoTSiteWiseCancelApi]
  | (string & {});

export const stateAwsIoTSiteWiseCancelApiSchema: EnumSchema<StateAwsIoTSiteWiseCancelApi> =
  s.enumOf<StateAwsIoTSiteWiseCancelApi>(StateAwsIoTSiteWiseCancelApi);
