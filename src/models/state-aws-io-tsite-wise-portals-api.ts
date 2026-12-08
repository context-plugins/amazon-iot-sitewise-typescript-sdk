import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the portal. */
export const StateAwsIoTSiteWisePortalsApi = {
  Creating: "CREATING",
  Pending: "PENDING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWisePortalsApi =
  | (typeof StateAwsIoTSiteWisePortalsApi)[keyof typeof StateAwsIoTSiteWisePortalsApi]
  | (string & {});

export const stateAwsIoTSiteWisePortalsApiSchema: EnumSchema<StateAwsIoTSiteWisePortalsApi> =
  s.enumOf<StateAwsIoTSiteWisePortalsApi>(StateAwsIoTSiteWisePortalsApi);
