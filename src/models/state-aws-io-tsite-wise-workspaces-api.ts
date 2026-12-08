import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the workspace. */
export const StateAwsIoTSiteWiseWorkspacesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWiseWorkspacesApi =
  | (typeof StateAwsIoTSiteWiseWorkspacesApi)[keyof typeof StateAwsIoTSiteWiseWorkspacesApi]
  | (string & {});

export const stateAwsIoTSiteWiseWorkspacesApiSchema: EnumSchema<StateAwsIoTSiteWiseWorkspacesApi> =
  s.enumOf<StateAwsIoTSiteWiseWorkspacesApi>(StateAwsIoTSiteWiseWorkspacesApi);
