import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the resource. */
export const StateAwsIoTSiteWisePipelinesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWisePipelinesApi =
  | (typeof StateAwsIoTSiteWisePipelinesApi)[keyof typeof StateAwsIoTSiteWisePipelinesApi]
  | (string & {});

export const stateAwsIoTSiteWisePipelinesApiSchema: EnumSchema<StateAwsIoTSiteWisePipelinesApi> =
  s.enumOf<StateAwsIoTSiteWisePipelinesApi>(StateAwsIoTSiteWisePipelinesApi);
