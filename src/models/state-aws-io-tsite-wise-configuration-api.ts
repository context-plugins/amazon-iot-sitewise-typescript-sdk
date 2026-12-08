import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the configuration. */
export const StateAwsIoTSiteWiseConfigurationApi = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type StateAwsIoTSiteWiseConfigurationApi =
  | (typeof StateAwsIoTSiteWiseConfigurationApi)[keyof typeof StateAwsIoTSiteWiseConfigurationApi]
  | (string & {});

export const stateAwsIoTSiteWiseConfigurationApiSchema: EnumSchema<StateAwsIoTSiteWiseConfigurationApi> =
  s.enumOf<StateAwsIoTSiteWiseConfigurationApi>(StateAwsIoTSiteWiseConfigurationApi);
